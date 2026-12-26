import { cache } from "react";

import { FileSystemCourseRepository } from "./content-repository";
import type { Course, CourseRepository, Lesson } from "./types";

/** Memoises repository reads per render pass so layouts and pages share one parse. */
class CachedCourseRepository implements CourseRepository {
  readonly getCourses: () => Promise<Course[]>;
  readonly getCourse: (courseSlug: string) => Promise<Course | undefined>;
  readonly getLesson: (
    courseSlug: string,
    lessonSlug: string,
  ) => Promise<Lesson | undefined>;

  constructor(inner: CourseRepository) {
    this.getCourses = cache(() => inner.getCourses());
    this.getCourse = cache((courseSlug: string) => inner.getCourse(courseSlug));
    this.getLesson = cache((courseSlug: string, lessonSlug: string) =>
      inner.getLesson(courseSlug, lessonSlug),
    );
  }
}

/** Composition root: the only place that chooses the concrete repository. */
export const courseRepository: CourseRepository = new CachedCourseRepository(
  new FileSystemCourseRepository(),
);

export type { Course, CourseRepository, Lesson, SlideType } from "./types";
