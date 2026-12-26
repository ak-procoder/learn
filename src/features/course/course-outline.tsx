import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { LessonStatus } from "@/features/progress/lesson-status";
import type { Course } from "@/lib/courses";
import { routes } from "@/lib/routes";

export function CourseOutline({ course }: { course: Course }) {
  return (
    <ol className="space-y-3">
      {course.lessons.map((lesson) => (
        <li key={lesson.slug}>
          <Link
            prefetch={false}
            href={routes.lesson(course.slug, lesson.slug)}
            className="group flex items-center gap-4 rounded-xl border bg-surface p-4 transition-colors hover:border-accent/60"
          >
            <LessonStatus courseSlug={course.slug} lessonSlug={lesson.slug} order={lesson.order} />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{lesson.title}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">{lesson.summary}</span>
            </span>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{lesson.duration} min</span>
            <ChevronRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
