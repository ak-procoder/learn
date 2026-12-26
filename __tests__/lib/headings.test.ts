import { extractHeadings, stripLeadingTitle } from "@/lib/headings";

describe("extractHeadings", () => {
  const markdown = [
    "# Title",
    "",
    "## Overview",
    "text",
    "### A `code` heading with [a link](https://example.com)",
    "```md",
    "## Not a heading",
    "```",
    "## Overview",
  ].join("\n");

  test("returns h2 and h3 headings outside code fences", () => {
    expect(extractHeadings(markdown).map((heading) => heading.text)).toEqual([
      "Overview",
      "A code heading with a link",
      "Overview",
    ]);
  });

  test("de-duplicates ids the way rehype-slug does", () => {
    const ids = extractHeadings(markdown).map((heading) => heading.id);
    expect(ids).toEqual(["overview", "a-code-heading-with-a-link", "overview-1"]);
  });

  test("filters by level", () => {
    expect(extractHeadings(markdown, { minLevel: 2, maxLevel: 2 })).toHaveLength(2);
  });
});

describe("stripLeadingTitle", () => {
  test("removes only a leading level-one heading", () => {
    expect(stripLeadingTitle("# Title\n\nIntro\n\n# Later")).toBe("Intro\n\n# Later");
    expect(stripLeadingTitle("Intro\n# Title")).toBe("Intro\n# Title");
  });
});
