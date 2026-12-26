import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { parseLessonMarkdown } from "@/lib/markdown-to-slides";

import type {
  Course,
  CourseManifest,
  CourseRepository,
  Lesson,
  LessonSummary,
} from "./types";

export class FileSystemCourseRepository implements CourseRepository {
  constructor(private readonly contentRoot: string = path.join(process.cwd(), "content", "courses")) {}

  async getCourses(): Promise<Course[]> {
    const entries = await readdir(this.contentRoot, { withFileTypes: true });
    const courses = await Promise.all(
      entries
        .filter((entry) => entry.isDirectory())
        .map((entry) => this.getCourse(entry.name)),
    );

    return courses
      .filter((course): course is Course => course !== undefined)
      .sort((left, right) => left.manifest.order - right.manifest.order);
  }

  async getCourse(courseSlug: string): Promise<Course | undefined> {
    const safeSlug = assertSafeSlug(courseSlug);
    const courseDirectory = path.join(this.contentRoot, safeSlug);

    try {
      const manifest = await this.readManifest(courseDirectory);
      const lessons = await this.readLessonSummaries(safeSlug, courseDirectory);
      return { slug: safeSlug, manifest, lessons };
    } catch (error) {
      if (isMissingFileError(error)) return undefined;
      throw error;
    }
  }

  async getLesson(courseSlug: string, lessonSlug: string): Promise<Lesson | undefined> {
    const safeCourseSlug = assertSafeSlug(courseSlug);
    const safeLessonSlug = assertSafeSlug(lessonSlug);
    const filePath = path.join(
      this.contentRoot,
      safeCourseSlug,
      `${safeLessonSlug}.md`,
    );

    try {
      const parsed = parseLessonMarkdown(await readFile(filePath, "utf8"));
      return {
        slug: safeLessonSlug,
        courseSlug: safeCourseSlug,
        title: parsed.frontmatter.title,
        summary: parsed.frontmatter.summary,
        duration: parsed.frontmatter.duration,
        order: parsed.frontmatter.order,
        markdown: parsed.markdown,
        slides: parsed.slides,
      };
    } catch (error) {
      if (isMissingFileError(error)) return undefined;
      throw new Error(`Unable to load lesson ${safeCourseSlug}/${safeLessonSlug}.`, {
        cause: error,
      });
    }
  }

  private async readManifest(courseDirectory: string): Promise<CourseManifest> {
    const raw = JSON.parse(await readFile(path.join(courseDirectory, "course.json"), "utf8")) as unknown;
    return validateManifest(raw, courseDirectory);
  }

  private async readLessonSummaries(
    courseSlug: string,
    courseDirectory: string,
  ): Promise<LessonSummary[]> {
    const entries = await readdir(courseDirectory, { withFileTypes: true });
    const markdownFiles = entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
      .sort();

    const lessons = await Promise.all(
      markdownFiles.map(async (fileName) => {
        const parsed = parseLessonMarkdown(
          await readFile(path.join(courseDirectory, fileName), "utf8"),
        );
        return {
          slug: fileName.slice(0, -3),
          title: parsed.frontmatter.title,
          summary: parsed.frontmatter.summary,
          duration: parsed.frontmatter.duration,
          order: parsed.frontmatter.order,
        };
      }),
    );

    validateUniqueLessonOrder(courseSlug, lessons);
    return lessons.sort((left, right) => left.order - right.order);
  }
}

function validateManifest(value: unknown, courseDirectory: string): CourseManifest {
  if (!isRecord(value)) {
    throw new Error(`Course manifest in ${courseDirectory} must be an object.`);
  }

  requireString(value.title, "title", courseDirectory);
  requireString(value.description, "description", courseDirectory);
  requireString(value.icon, "icon", courseDirectory);
  requireNumber(value.order, "order", courseDirectory);

  const prerequisites = value.prerequisites;
  if (
    prerequisites !== undefined &&
    (!Array.isArray(prerequisites) || prerequisites.some((item) => !isNonEmptyString(item)))
  ) {
    throw new Error(`Course manifest in ${courseDirectory} has invalid prerequisites.`);
  }

  return {
    title: value.title,
    description: value.description,
    order: value.order,
    icon: value.icon,
    ...(prerequisites ? { prerequisites } : {}),
  };
}

function validateUniqueLessonOrder(courseSlug: string, lessons: LessonSummary[]): void {
  const duplicate = lessons.find(
    (lesson, index) =>
      lessons.findIndex((candidate) => candidate.order === lesson.order) !== index,
  );

  if (duplicate) {
    throw new Error(`Course ${courseSlug} has duplicate lesson order ${duplicate.order}.`);
  }
}

function assertSafeSlug(value: string): string {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new Error(`Invalid content slug: ${value}`);
  }
  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function requireString(
  value: unknown,
  key: string,
  courseDirectory: string,
): asserts value is string {
  if (!isNonEmptyString(value)) {
    throw new Error(`Course manifest in ${courseDirectory} requires a valid '${key}'.`);
  }
}

function requireNumber(
  value: unknown,
  key: string,
  courseDirectory: string,
): asserts value is number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Course manifest in ${courseDirectory} requires a numeric '${key}'.`);
  }
}

function isMissingFileError(error: unknown): boolean {
  return isRecord(error) && error.code === "ENOENT";
}

export const courseRepository = new FileSystemCourseRepository();
