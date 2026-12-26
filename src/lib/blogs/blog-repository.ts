import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

import type { BlogPost, BlogPostSummary, BlogRepository } from "./types";

const WORDS_PER_MINUTE = 220;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Reads posts from `content/blogs/<slug>.md`.
 *
 * Frontmatter: `title`, `summary`, `date` (YYYY-MM-DD), optional `tags`
 * and `draft: true` (drafts are hidden everywhere).
 */
export class FileSystemBlogRepository implements BlogRepository {
  constructor(private readonly contentRoot: string = path.join(process.cwd(), "content", "blogs")) {}

  async getPosts(): Promise<BlogPostSummary[]> {
    const fileNames = await this.listMarkdownFiles();
    const posts = await Promise.all(fileNames.map((fileName) => this.getPost(fileName.slice(0, -3))));

    return posts
      .filter((post): post is BlogPost => post !== undefined)
      .map(toSummary)
      .sort((left, right) => right.date.localeCompare(left.date));
  }

  async getPost(slug: string): Promise<BlogPost | undefined> {
    if (!SLUG_PATTERN.test(slug)) return undefined;

    let source: string;
    try {
      source = await readFile(path.join(this.contentRoot, `${slug}.md`), "utf8");
    } catch (error) {
      if (isMissingFileError(error)) return undefined;
      throw error;
    }

    const { data, content } = matter(source);
    if (data.draft === true) return undefined;

    const markdown = content.trim();
    return {
      slug,
      title: requireString(data.title, "title", slug),
      summary: requireString(data.summary, "summary", slug),
      date: requireDate(data.date, slug),
      tags: readTags(data.tags, slug),
      readingMinutes: estimateReadingMinutes(markdown),
      markdown,
    };
  }

  private async listMarkdownFiles(): Promise<string[]> {
    try {
      const entries = await readdir(this.contentRoot, { withFileTypes: true });
      return entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map((entry) => entry.name);
    } catch (error) {
      // No folder yet means no posts, not a broken build.
      if (isMissingFileError(error)) return [];
      throw error;
    }
  }
}

function toSummary({ slug, title, summary, date, tags, readingMinutes }: BlogPost): BlogPostSummary {
  return { slug, title, summary, date, tags, readingMinutes };
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function requireString(value: unknown, key: string, slug: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Blog post '${slug}' requires a non-empty '${key}' in its frontmatter.`);
  }
  return value.trim();
}

function requireDate(value: unknown, slug: string): string {
  // YAML turns an unquoted 2026-01-31 into a Date.
  const date = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  if (typeof date !== "string" || !DATE_PATTERN.test(date) || Number.isNaN(Date.parse(date))) {
    throw new Error(`Blog post '${slug}' requires a 'date' formatted as YYYY-MM-DD.`);
  }
  return date;
}

function readTags(value: unknown, slug: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== "string" || tag.trim() === "")) {
    throw new Error(`Blog post '${slug}' has invalid 'tags'; use a list of strings.`);
  }
  return value.map((tag: string) => tag.trim());
}

function isMissingFileError(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: unknown }).code === "ENOENT";
}
