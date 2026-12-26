import { renderCatalogMarkdown, renderHomeMarkdown } from "@/lib/catalog-markdown";

import { makeCourse } from "../support/fixtures";

const courses = [
  { ...makeCourse("networks", 2, "Computer Networks"), manifest: { ...makeCourse("networks").manifest, title: "Computer Networks", prerequisites: ["Basic computing"] } },
  makeCourse("cloud", 1, "Cloud Computing"),
];

describe("renderHomeMarkdown", () => {
  const markdown = renderHomeMarkdown(courses);

  test("is a titled Markdown document with a summary line", () => {
    expect(markdown).toMatch(/^# .+\n\n> .+/);
  });

  test("links every course with an absolute URL", () => {
    expect(markdown).toMatch(/\[Computer Networks\]\(https:\/\/[^)]+\/courses\/networks\/\)/);
    expect(markdown).toMatch(/\[Cloud Computing\]\(https:\/\/[^)]+\/courses\/cloud\/\)/);
  });

  test("states the content-use signal and links the machine-readable files", () => {
    expect(markdown).toContain("Content-Signal: search=yes, ai-input=yes, ai-train=no");
    for (const file of ["/llms.txt", "/llms-full.txt", "/catalog.json", "/sitemap.xml"]) {
      expect(markdown).toContain(file);
    }
  });

  test("uses the singular for a one-lesson course", () => {
    expect(markdown).toContain("(1 lesson, 10 min)");
    expect(markdown).not.toContain("1 lessons");
  });

  test("contains no HTML", () => {
    expect(markdown).not.toMatch(/<\/?[a-z][^>]*>/i);
  });
});

describe("renderCatalogMarkdown", () => {
  const markdown = renderCatalogMarkdown(courses);

  test("lists each course's lessons with links and durations", () => {
    expect(markdown).toMatch(/\[Lesson 1\]\(https:\/\/[^)]+\/courses\/networks\/01-lesson\/\): Summary 1 \(10 min\)/);
  });

  test("includes prerequisites only where a course has them", () => {
    expect(markdown).toContain("Prerequisites: Basic computing");
    expect(markdown.match(/Prerequisites:/g)).toHaveLength(1);
  });
});
