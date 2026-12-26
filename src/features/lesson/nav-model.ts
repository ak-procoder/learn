import type { Course } from "@/lib/courses";

/** Lean, serialisable projection of a course for the navigation sidebar. */
export interface NavCourse {
  slug: string;
  title: string;
  icon: string;
  lessons: { slug: string; title: string; order: number }[];
}

export function toNavCourses(courses: Course[]): NavCourse[] {
  return courses.map(({ slug, manifest, lessons }) => ({
    slug,
    title: manifest.title,
    icon: manifest.icon,
    lessons: lessons.map(({ slug: lessonSlug, title, order }) => ({ slug: lessonSlug, title, order })),
  }));
}
