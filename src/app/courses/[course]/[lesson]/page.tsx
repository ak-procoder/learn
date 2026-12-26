import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CourseStructuredData } from "@/components/seo/course-structured-data";
import { ReadingView } from "@/features/lesson/reading-view";
import { courseRepository } from "@/lib/courses";
import { getAdjacentLessons } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";

interface LessonPageProps {
  params: Promise<{ course: string; lesson: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.slug, lesson: lesson.slug })),
  );
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { course, lesson: lessonSlug } = await params;
  const lesson = await courseRepository.getLesson(course, lessonSlug);
  if (!lesson) return {};

  const url = routes.lesson(course, lesson.slug);
  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: lesson.title, description: lesson.summary, url },
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [course, lesson] = await Promise.all([
    courseRepository.getCourse(courseSlug),
    courseRepository.getLesson(courseSlug, lessonSlug),
  ]);
  const adjacent = course && getAdjacentLessons(course, lessonSlug);
  if (!course || !lesson || !adjacent) notFound();

  return (
    <>
      <CourseStructuredData course={course} lesson={lesson} />
      <ReadingView
        lesson={lesson}
        position={{ current: adjacent.index + 1, total: course.lessons.length }}
        previous={adjacent.previous}
        next={adjacent.next}
      />
    </>
  );
}
