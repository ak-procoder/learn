import { parseLessonMarkdown, splitMarkdownIntoSlides } from "@/lib/markdown-to-slides";

const lesson = `---
title: Runtime Architecture
summary: Understand the execution path.
duration: 12
order: 1
---
# Runtime Architecture

## Request flow

- Validate input
- Execute handler

## Code walkthrough

\`\`\`typescript
const value = "---";

if (value) {
  console.log(value);
}
\`\`\`

---

| Mode | Purpose |
| --- | --- |
| Reading | Reference |
| Slides | Presentation |
`;

describe("Markdown slide parser", () => {
  test("parses typed frontmatter and raw Markdown", () => {
    const parsed = parseLessonMarkdown(lesson);

    expect(parsed.frontmatter.title).toBe("Runtime Architecture");
    expect(parsed.markdown).toContain("# Runtime Architecture");
    expect(parsed.slides).toHaveLength(4);
  });

  test("does not split horizontal rules inside code fences", () => {
    const slides = parseLessonMarkdown(lesson).slides;

    expect(slides.map((slide) => slide.title)).toEqual([
      "Runtime Architecture",
      "Request flow",
      "Code walkthrough",
      "Section 4",
    ]);
    expect(slides[2].markdown).toContain('const value = "---";');
  });

  test("classifies code, comparison, and Mermaid slides", () => {
    const slides = splitMarkdownIntoSlides(`## Walkthrough
\`\`\`ts
console.log("hello");
\`\`\`

## Options

| A | B |
| --- | --- |
| 1 | 2 |

## Diagram

\`\`\`mermaid
flowchart LR
  A --> B
\`\`\``);

    expect(slides.map((slide) => slide.type)).toEqual([
      "code-walkthrough",
      "comparison",
      "architecture",
    ]);
  });

  test("rejects missing required frontmatter", () => {
    expect(() =>
      parseLessonMarkdown(`---
title: Incomplete
---
Content`),
    ).toThrow("summary");
  });
});
