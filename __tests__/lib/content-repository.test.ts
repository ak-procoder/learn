import path from "node:path";

import { FileSystemCourseRepository } from "@/lib/courses/content-repository";

const repository = new FileSystemCourseRepository(
  path.join(process.cwd(), "content", "courses"),
);

describe("FileSystemCourseRepository", () => {
  test("discovers and orders valid course manifests", async () => {
    const courses = await repository.getCourses();

    expect(courses.map((course) => course.slug)).toEqual([
      "nextjs-foundations",
      "typescript-patterns",
      "computer-networks",
      "linux-fundamentals",
      "cloud-computing",
    ]);
    expect(courses[0].lessons).toHaveLength(3);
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
