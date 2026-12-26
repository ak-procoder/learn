import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { LessonExperience } from "@/components/learning/lesson-experience";
import { CourseStructuredData } from "@/components/seo/course-structured-data";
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

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const lesson = await courseRepository.getLesson(courseSlug, lessonSlug);
  if (!lesson) return {};

  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: {
      canonical: `/courses/${courseSlug}/${lesson.slug}/`,
    },
    openGraph: {
      type: "article",
      title: lesson.title,
      description: lesson.summary,
      url: `/courses/${courseSlug}/${lesson.slug}/`,
    },
  };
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
    <>
      <CourseStructuredData course={course} lesson={lesson} />
      <LessonExperience
        courses={courses}
        course={course}
        lesson={lesson}
        previousLesson={previousLesson}
        nextLesson={nextLesson}
      />
    </>
  );
}
