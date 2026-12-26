import path from "node:path";

import { FileSystemCourseRepository } from "@/lib/courses/content-repository";

const repository = new FileSystemCourseRepository(
  path.join(process.cwd(), "content", "courses"),
);

describe("FileSystemCourseRepository", () => {
  test("discovers and orders valid course manifests", async () => {
    const courses = await repository.getCourses();

    expect(courses.map((course) => course.manifest.title)).toEqual([
      "Computer Networks",
      "Linux Fundamentals",
      "Cloud Computing",
      "HTML and CSS",
      "TypeScript and Patterns",
      "Next.js App Router Foundations",
      "Data Structures and Algorithms",
      "Python",
      "DevOps",
      "AI and Machine Learning",
      "Agentic AI and Agents",
    ]);
  });

  test("gives every course a unique order", async () => {
    const orders = (await repository.getCourses()).map((course) => course.manifest.order);

    expect(new Set(orders).size).toBe(orders.length);
  });

  test("every lesson of every course parses into at least two slides", async () => {
    for (const course of await repository.getCourses()) {
      expect(course.lessons.length).toBeGreaterThan(0);

      for (const summary of course.lessons) {
        const lesson = await repository.getLesson(course.slug, summary.slug);

        expect(lesson).toBeDefined();
        expect(lesson!.slides.length).toBeGreaterThanOrEqual(2);
        expect(lesson!.duration).toBeGreaterThan(0);
      }
    }
  });

  test("loads lessons and slide metadata", async () => {
    const lesson = await repository.getLesson(
      "nextjs-foundations",
      "01-routing",
    );

    expect(lesson?.title).toBe("Routing and Route Boundaries");
    expect(lesson?.slides.length).toBeGreaterThanOrEqual(4);
    expect(lesson?.slides.some((slide) => slide.type === "architecture")).toBe(true);
  });

  test("returns undefined for missing content", async () => {
    await expect(
      repository.getLesson("nextjs-foundations", "missing"),
    ).resolves.toBeUndefined();
  });

  test("rejects traversal-like slugs", async () => {
    await expect(repository.getCourse("../public")).rejects.toThrow(
      "Invalid content slug",
    );
  });
});
