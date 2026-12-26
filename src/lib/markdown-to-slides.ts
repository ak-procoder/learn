import matter from "gray-matter";

import type {
  LessonFrontmatter,
  LessonSlide,
  SlideType,
} from "@/lib/courses/types";

const SLIDE_TYPES = new Set<SlideType>([
  "concept",
  "code-walkthrough",
  "comparison",
  "architecture",
  "quiz",
]);

export interface ParsedLesson {
  frontmatter: LessonFrontmatter;
  markdown: string;
  slides: LessonSlide[];
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function parseLessonMarkdown(source: string): ParsedLesson {
  const { data, content } = matter(source);
  const frontmatter = validateFrontmatter(data);
  const markdown = content.trim();

  return {
    frontmatter,
    markdown,
    slides: splitMarkdownIntoSlides(markdown, frontmatter.type),
  };
}

export function splitMarkdownIntoSlides(
  markdown: string,
  defaultType: SlideType = "concept",
): LessonSlide[] {
  const chunks: string[] = [];
  let lines: string[] = [];
  let fence: "`" | "~" | null = null;

  const flush = () => {
    const chunk = lines.join("\n").trim();
    if (chunk) chunks.push(chunk);
    lines = [];
  };

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0] as "`" | "~";
      fence = fence === marker ? null : fence ?? marker;
      lines.push(line);
      continue;
    }

    if (!fence && /^---+\s*$/.test(line)) {
      flush();
      continue;
    }

    if (!fence && /^##\s+/.test(line) && lines.some((entry) => entry.trim())) {
      flush();
    }

    lines.push(line);
  }

  flush();

  return chunks.map((chunk, index) => {
    const heading = chunk.match(/^#{1,2}\s+(.+)$/m)?.[1];
    const title = heading?.trim() || `Section ${index + 1}`;
    const type = inferSlideType(chunk, defaultType);
    const baseId = slugify(title) || `slide-${index + 1}`;

    return {
      id: `${index + 1}-${baseId}`,
      title,
      markdown: chunk,
      type,
    };
  });
}

function inferSlideType(markdown: string, fallback: SlideType): SlideType {
  if (fallback === "quiz" || /\b(?:quiz|quick check|knowledge check)\b/i.test(markdown)) {
    return "quiz";
  }

  if (/```(?:mermaid)?/.test(markdown) && /(?:flowchart|sequenceDiagram|graph)/.test(markdown)) {
    return "architecture";
  }

  if (/```(?!mermaid)/.test(markdown)) {
    return "code-walkthrough";
  }

  if (/^\|.+\|$/m.test(markdown)) {
    return "comparison";
  }

  return fallback;
}

function validateFrontmatter(data: Record<string, unknown>): LessonFrontmatter {
  const { title, summary, duration, order, type } = data;

  assertString(title, "Lesson frontmatter 'title' must be a string.");
  assertString(summary, "Lesson frontmatter 'summary' must be a string.");
  assertNumber(duration, "Lesson frontmatter 'duration' must be a number.");
  assertNumber(order, "Lesson frontmatter 'order' must be a number.");

  if (type !== undefined && (!isString(type) || !SLIDE_TYPES.has(type as SlideType))) {
    throw new Error(
      `Lesson frontmatter 'type' must be one of: ${[...SLIDE_TYPES].join(", ")}.`,
    );
  }

  return {
    title,
    summary,
    duration,
    order,
    ...(type ? { type: type as SlideType } : {}),
  };
}

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function assertString(value: unknown, message: string): asserts value is string {
  if (!isString(value)) throw new Error(message);
}

function assertNumber(value: unknown, message: string): asserts value is number {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(message);
}
