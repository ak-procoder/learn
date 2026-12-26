import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { FileSystemBlogRepository } from "@/lib/blogs/blog-repository";
import { formatPostDate } from "@/lib/blogs/format";

function post(frontmatter: Record<string, string>, body = "Hello world."): string {
  const lines = Object.entries(frontmatter).map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join("\n")}\n---\n\n${body}\n`;
}

describe("FileSystemBlogRepository", () => {
  let root: string;
  let repository: FileSystemBlogRepository;

  beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), "blogs-"));
    repository = new FileSystemBlogRepository(root);
  });

  afterEach(() => rm(root, { recursive: true, force: true }));

  const write = (name: string, content: string) => writeFile(path.join(root, name), content);

  test("returns no posts when the folder is empty or missing", async () => {
    expect(await repository.getPosts()).toEqual([]);
    expect(await new FileSystemBlogRepository(path.join(root, "nope")).getPosts()).toEqual([]);
  });

  test("lists published posts newest first and hides drafts", async () => {
    await write("old.md", post({ title: "Old", summary: "s", date: "2026-01-05" }));
    await write("new.md", post({ title: "New", summary: "s", date: "2026-03-01", tags: "[web, ai]" }));
    await write("wip.md", post({ title: "WIP", summary: "s", date: "2026-04-01", draft: "true" }));
    await write("notes.txt", "ignored");

    const posts = await repository.getPosts();

    expect(posts.map((entry) => entry.slug)).toEqual(["new", "old"]);
    expect(posts[0]).toMatchObject({ title: "New", date: "2026-03-01", tags: ["web", "ai"] });
    expect(posts[0]).not.toHaveProperty("markdown");
    expect(await repository.getPost("wip")).toBeUndefined();
  });

  test("loads a post body and estimates reading time", async () => {
    await write("long.md", post({ title: "Long", summary: "s", date: "2026-02-02" }, "word ".repeat(660)));

    const loaded = await repository.getPost("long");

    expect(loaded?.markdown.startsWith("word")).toBe(true);
    expect(loaded?.readingMinutes).toBe(3);
  });

  test("returns undefined for unknown or unsafe slugs", async () => {
    expect(await repository.getPost("missing")).toBeUndefined();
    expect(await repository.getPost("../secret")).toBeUndefined();
  });

  test.each([
    ["missing title", { summary: "s", date: "2026-01-01" }],
    ["missing summary", { title: "t", date: "2026-01-01" }],
    ["bad date", { title: "t", summary: "s", date: "yesterday" }],
  ])("rejects a post with %s", async (_label, frontmatter) => {
    await write("bad.md", post(frontmatter));

    await expect(repository.getPost("bad")).rejects.toThrow(/Blog post 'bad'/);
  });
});

describe("published blog content", () => {
  test("every post in content/blogs parses and is listed newest first", async () => {
    const posts = await new FileSystemBlogRepository().getPosts();
    const dates = posts.map((post) => post.date);

    expect(posts.length).toBeGreaterThan(0);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const post of posts) expect(await new FileSystemBlogRepository().getPost(post.slug)).toBeDefined();
  });
});

describe("formatPostDate", () => {
  test("formats without shifting the day across timezones", () => {
    expect(formatPostDate("2026-01-01")).toBe("January 1, 2026");
  });
});
