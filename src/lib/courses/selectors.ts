import type { Course, LessonSummary } from "./types";

export function getTotalMinutes(course: Course): number {
  return course.lessons.reduce((total, lesson) => total + lesson.duration, 0);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} hr ${remainder} min` : `${hours} hr`;
}

export interface AdjacentLessons {
  index: number;
  previous?: LessonSummary;
  next?: LessonSummary;
}

export function getAdjacentLessons(
  course: Course,
  lessonSlug: string,
): AdjacentLessons | undefined {
  const index = course.lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  if (index === -1) return undefined;

  return {
    index,
    previous: course.lessons[index - 1],
    next: course.lessons[index + 1],
  };
}

export function filterCourses(courses: readonly Course[], query: string): Course[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [...courses];

  return courses.filter((course) => {
    const haystack = [
      course.manifest.title,
      course.manifest.description,
      ...course.lessons.map((lesson) => lesson.title),
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
