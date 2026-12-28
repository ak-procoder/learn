// Content quality gate for lessons.
//
// Usage:
//   npm run validate:content                      checks every lesson
//   npm run validate:content -- python devops     checks only those course folders
//   npm run validate:content -- content/courses/python/01-basics.md   checks single files
//   npm run validate:content -- --min-words=1400  changes the minimum prose words per lesson
//
// Errors fail the run. Warnings point at slides or sections that will be hard to read.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content", "courses");
const args = process.argv.slice(2);
const flags = Object.fromEntries(
  args.filter((arg) => arg.startsWith("--")).map((arg) => arg.replace(/^--/, "").split("=")),
);
const targets = args.filter((arg) => !arg.startsWith("--"));

const MIN_WORDS = Number(flags["min-words"] ?? 1200);
const MIN_SECTIONS = 6;
const MAX_SLIDE_WORDS = 210;
const MAX_CODE_LINES = 30;

const dom = new JSDOM("<!doctype html><html><body></body></html>");
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const { default: mermaid } = await import("mermaid");
mermaid.initialize({ startOnLoad: false });

function lessonFiles() {
  if (targets.length === 0) return allLessons();
  return targets.flatMap((target) => {
    if (target.endsWith(".md")) return [path.resolve(target)];
    const folder = path.join(root, target);
    return existsSync(folder) ? markdownIn(folder) : [];
  });
}

function allLessons() {
  return readdirSync(root)
    .filter((name) => statSync(path.join(root, name)).isDirectory())
    .flatMap((name) => markdownIn(path.join(root, name)));
}

function markdownIn(folder) {
  return readdirSync(folder)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => path.join(folder, name));
}

/** Splits like the site does: on --- rules and ## headings, never inside code fences. */
function splitSlides(markdown) {
  const slides = [];
  let lines = [];
  let fence = null;
  const flush = () => {
    const chunk = lines.join("\n").trim();
    if (chunk) slides.push(chunk);
    lines = [];
  };
  for (const line of markdown.split(/\r?\n/)) {
    const marker = line.match(/^\s*(```+|~~~+)/)?.[1]?.[0];
    if (marker) {
      fence = fence === marker ? null : (fence ?? marker);
      lines.push(line);
      continue;
    }
    if (!fence && /^---+\s*$/.test(line)) {
      flush();
      continue;
    }
    if (!fence && /^##\s+/.test(line) && lines.some((entry) => entry.trim())) flush();
    lines.push(line);
  }
  flush();
  return slides;
}

function proseWords(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/^\|.*\|$/gm, " ")
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

function collectBlockBodies(markdown) {
  const out = [];
  let open = null;
  markdown.split(/\r?\n/).forEach((line, index) => {
    const match = line.match(/^\s*(```+|~~~+)\s*([^\s{]*)/);
    if (match && !open) {
      open = { language: match[2], startLine: index + 1, marker: match[1][0], body: [] };
    } else if (match && open && match[1][0] === open.marker) {
      out.push({ ...open, body: open.body.join("\n") });
      open = null;
    } else if (open) {
      open.body.push(line);
    }
  });
  if (open) out.push({ ...open, body: open.body.join("\n"), unclosed: true });
  return out;
}

function pythonSyntaxError(code) {
  try {
    execFileSync("python3", ["-c", "import ast,sys; ast.parse(sys.stdin.read())"], {
      input: code,
      stdio: ["pipe", "ignore", "pipe"],
    });
    return null;
  } catch (error) {
    return String(error.stderr ?? error.message).trim().split("\n").slice(-2).join(" ");
  }
}

const results = [];
const orderByCourse = new Map();

for (const file of lessonFiles()) {
  const relative = path.relative(process.cwd(), file);
  const errors = [];
  const warnings = [];
  const raw = readFileSync(file, "utf8");
  let parsed;
  try {
    parsed = matter(raw);
  } catch (error) {
    results.push({ relative, errors: [`Frontmatter is not valid YAML: ${error.message}`], warnings, stats: {} });
    continue;
  }
  const { data, content } = parsed;
  const course = path.basename(path.dirname(file));
  const name = path.basename(file);

  if (typeof data.title !== "string" || !data.title.trim()) errors.push("frontmatter 'title' must be a non-empty string");
  if (typeof data.summary !== "string" || !data.summary.trim()) errors.push("frontmatter 'summary' must be a non-empty string");
  if (typeof data.duration !== "number" || !(data.duration > 0)) errors.push("frontmatter 'duration' must be a positive number of minutes");
  if (typeof data.order !== "number") errors.push("frontmatter 'order' must be a number");
  const prefix = Number(name.match(/^(\d+)-/)?.[1]);
  if (!Number.isNaN(prefix) && typeof data.order === "number" && prefix !== data.order) {
    errors.push(`filename prefix ${prefix} does not match order ${data.order}`);
  }
  const seen = orderByCourse.get(course) ?? new Map();
  if (seen.has(data.order)) errors.push(`duplicate order ${data.order} (also ${seen.get(data.order)})`);
  seen.set(data.order, name);
  orderByCourse.set(course, seen);

  const words = proseWords(content);
  if (words < MIN_WORDS) errors.push(`only ${words} prose words (minimum ${MIN_WORDS})`);
  if (typeof data.duration === "number" && words > 0) {
    const expected = Math.round(words / 200);
    if (data.duration < expected * 0.6) warnings.push(`duration ${data.duration} min looks short for ${words} words (about ${expected} min)`);
  }

  const slides = splitSlides(content.trim());
  if (slides.length < MIN_SECTIONS) errors.push(`only ${slides.length} slides (minimum ${MIN_SECTIONS})`);

  const blocks = collectBlockBodies(content);
  if (blocks.some((block) => block.unclosed)) errors.push("a code fence is never closed");

  const diagrams = blocks.filter((block) => block.language === "mermaid");
  for (const diagram of diagrams) {
    try {
      await mermaid.parse(diagram.body);
    } catch (error) {
      errors.push(`mermaid diagram near line ${diagram.startLine} does not parse: ${String(error.message).split("\n")[0]}`);
    }
  }
  if (diagrams.length < 2) errors.push(`needs at least 2 mermaid diagrams (found ${diagrams.length})`);

  for (const block of blocks) {
    if (!block.language) warnings.push(`code fence at line ${block.startLine} has no language`);
    if (block.language === "python" || block.language === "py") {
      const problem = pythonSyntaxError(block.body);
      if (problem) errors.push(`python block near line ${block.startLine} has a syntax error: ${problem}`);
    }
    const lineCount = block.body.split("\n").length;
    if (block.language !== "mermaid" && lineCount > MAX_CODE_LINES) warnings.push(`code block near line ${block.startLine} has ${lineCount} lines (max ${MAX_CODE_LINES} reads well on a slide)`);
  }

  slides.forEach((slide, index) => {
    const slideWords = proseWords(slide);
    const title = slide.match(/^#{1,2}\s+(.+)$/m)?.[1] ?? `slide ${index + 1}`;
    if (slideWords > MAX_SLIDE_WORDS) warnings.push(`slide "${title}" has ${slideWords} prose words (max ${MAX_SLIDE_WORDS}); split it with a ## heading or a --- rule`);
  });

  if (/\b(?:[A-Z] ){2,}[A-Z]\b/.test(content.replace(/```[\s\S]*?```/g, ""))) warnings.push("contains spaced-out capitals such as 'S D N'; write acronyms normally");
  if (/\b(TODO|TBD|lorem ipsum|coming soon)\b/i.test(content)) errors.push("contains placeholder text");
  if (/^#{4,}\s/m.test(content)) warnings.push("uses #### headings; prefer ## sections and ### sub-sections");
  if (!/^##\s+(Quick check|Check your understanding|Knowledge check)/im.test(content)) warnings.push("no 'Quick check' section found");
  if (!/^##\s+(Key takeaways|Takeaways|Summary)/im.test(content)) warnings.push("no 'Key takeaways' section found");

  results.push({ relative, errors, warnings, stats: { words, slides: slides.length, diagrams: diagrams.length, code: blocks.filter((block) => block.language !== "mermaid").length } });
}

let errorCount = 0;
let warningCount = 0;
for (const { relative, errors, warnings, stats } of results) {
  const status = errors.length ? "FAIL" : warnings.length ? "warn" : "ok  ";
  const summary = stats.words ? `${stats.words}w ${stats.slides} slides ${stats.diagrams} diagrams ${stats.code} code` : "";
  console.log(`${status} ${relative}  ${summary}`);
  for (const message of errors) console.log(`       error: ${message}`);
  for (const message of warnings) console.log(`       warn:  ${message}`);
  errorCount += errors.length;
  warningCount += warnings.length;
}
console.log(`\n${results.length} lessons checked, ${errorCount} errors, ${warningCount} warnings.`);
process.exit(errorCount ? 1 : 0);
