import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LessonMarkdown } from "@/features/markdown/lesson-markdown";
import { SlideDeck } from "@/features/slides/slide-deck";
import type { DeckSlide } from "@/features/slides/slide-types";
import { courseRepository } from "@/lib/courses";
import { getAdjacentLessons } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";

interface SlidesPageProps {
  params: Promise<{ course: string; lesson: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.slug, lesson: lesson.slug })),
  );
}

export async function generateMetadata({ params }: SlidesPageProps): Promise<Metadata> {
  const { course, lesson: lessonSlug } = await params;
  const lesson = await courseRepository.getLesson(course, lessonSlug);
  if (!lesson) return {};

  return {
    title: `${lesson.title} (slides)`,
    description: lesson.summary,
    alternates: { canonical: routes.lesson(course, lesson.slug) },
    robots: { index: false, follow: true },
  };
}

export default async function SlidesPage({ params }: SlidesPageProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [course, lesson] = await Promise.all([
    courseRepository.getCourse(courseSlug),
    courseRepository.getLesson(courseSlug, lessonSlug),
  ]);
  const adjacent = course && getAdjacentLessons(course, lessonSlug);
  if (!course || !lesson || !adjacent) notFound();

  const slides: DeckSlide[] = lesson.slides.map(({ id, title, type, markdown }) => ({
    id,
    title,
    type,
    markdown,
    content: <LessonMarkdown markdown={markdown} size="slide" reveal />,
  }));

  return (
    <SlideDeck
      courseSlug={courseSlug}
      lessonSlug={lessonSlug}
      lessonTitle={lesson.title}
      slides={slides}
      nextLesson={
        adjacent.next && {
          href: routes.slides(courseSlug, adjacent.next.slug),
          title: adjacent.next.title,
        }
      }
    />
  );
}
