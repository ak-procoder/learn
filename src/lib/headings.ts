import GithubSlugger from "github-slugger";

export interface Heading {
  id: string;
  text: string;
  level: number;
}

const FENCE = /^\s*(```+|~~~+)/;
const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/;

function toPlainText(value: string): string {
  return value
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .trim();
}

/** Mirrors rehype-slug so table-of-contents anchors match rendered heading ids. */
export function extractHeadings(
  markdown: string,
  { minLevel = 2, maxLevel = 3 }: { minLevel?: number; maxLevel?: number } = {},
): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let fence: string | null = null;

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = FENCE.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      fence = fence === marker ? null : (fence ?? marker);
      continue;
    }
    if (fence) continue;

    const match = HEADING.exec(line);
    if (!match) continue;

    const text = toPlainText(match[2]);
    const id = slugger.slug(text);
    const level = match[1].length;
    if (level >= minLevel && level <= maxLevel) headings.push({ id, text, level });
  }

  return headings;
}

/** The page renders the lesson title itself, so drop a duplicate leading H1. */
export function stripLeadingTitle(markdown: string): string {
  return markdown.replace(/^\s*#\s+.+\r?\n+/, "");
}
