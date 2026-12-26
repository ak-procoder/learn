import type { ShikiTransformer } from "shiki";

/** Parses a fence meta string such as "{1,3-5}" into a set of 1-based line numbers. */
export function parseLineRanges(meta: string | undefined): Set<number> {
  const lines = new Set<number>();
  const spec = meta?.match(/\{([^}]*)\}/)?.[1];
  if (!spec) return lines;

  for (const part of spec.split(",")) {
    const [start, end = start] = part.trim().split("-").map((value) => Number.parseInt(value, 10));
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start) continue;
    for (let line = start; line <= end; line += 1) lines.add(line);
  }

  return lines;
}

/** Dims every line outside the focused set so learners can follow a walkthrough. */
export function createFocusTransformer(focused: ReadonlySet<number>): ShikiTransformer {
  return {
    name: "focus-lines",
    line(node, line) {
      this.addClassToHast(node, focused.has(line) ? "is-focused" : "is-dimmed");
    },
  };
}
