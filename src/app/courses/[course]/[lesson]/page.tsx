import { notFound } from "next/navigation";

import { LessonExperience } from "@/components/learning/lesson-experience";
import { courseRepository } from "@/lib/courses/content-repository";

interface LessonPageProps {
  params: Promise<{ course: string; lesson: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      course: course.slug,
      lesson: lesson.slug,
    })),
  );
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [courses, course, lesson] = await Promise.all([
    courseRepository.getCourses(),
    courseRepository.getCourse(courseSlug),
    courseRepository.getLesson(courseSlug, lessonSlug),
  ]);

  if (!course || !lesson) notFound();

  const lessonIndex = course.lessons.findIndex(
    (candidate) => candidate.slug === lesson.slug,
  );
  const previousSummary = course.lessons[lessonIndex - 1];
  const nextSummary = course.lessons[lessonIndex + 1];
  const [previousLesson, nextLesson] = await Promise.all([
    previousSummary
      ? courseRepository.getLesson(course.slug, previousSummary.slug)
      : undefined,
    nextSummary
      ? courseRepository.getLesson(course.slug, nextSummary.slug)
      : undefined,
  ]);

  return (
    <LessonExperience
      courses={courses}
      course={course}
      lesson={lesson}
      previousLesson={previousLesson}
      nextLesson={nextLesson}
    />
  );
}
