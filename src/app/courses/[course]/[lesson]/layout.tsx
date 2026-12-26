import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { CourseNav } from "@/features/lesson/course-nav";
import { LessonToolbar } from "@/features/lesson/lesson-toolbar";
import { toNavCourses } from "@/features/lesson/nav-model";
import { TrackVisit } from "@/features/lesson/track-visit";
import { courseRepository } from "@/lib/courses";

interface LessonLayoutProps {
  children: ReactNode;
  params: Promise<{ course: string; lesson: string }>;
}

/** Shared by the reading and slide views, so switching views keeps the sidebar in place. */
export default async function LessonLayout({ children, params }: LessonLayoutProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const [courses, course] = await Promise.all([
    courseRepository.getCourses(),
    courseRepository.getCourse(courseSlug),
  ]);
  const lesson = course?.lessons.find((candidate) => candidate.slug === lessonSlug);
  if (!course || !lesson) notFound();

  const navCourses = toNavCourses(courses);

  return (
    <div className="lg:grid lg:grid-cols-[19rem_minmax(0,1fr)]">
      <TrackVisit courseSlug={courseSlug} lessonSlug={lessonSlug} />

      <aside className="hidden lg:block" aria-label="Course navigation">
        <div className="sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto border-r p-4">
          <CourseNav courses={navCourses} activeCourse={courseSlug} activeLesson={lessonSlug} />
        </div>
      </aside>

      <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col">
        <LessonToolbar
          courses={navCourses}
          courseSlug={courseSlug}
          courseTitle={course.manifest.title}
          lessonSlug={lessonSlug}
          lessonTitle={lesson.title}
        />
        <div className="flex flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
