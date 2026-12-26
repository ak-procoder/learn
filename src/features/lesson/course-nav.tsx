"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ProgressBar } from "@/components/ui/progress-bar";
import { CourseIcon } from "@/features/catalog/course-icon";
import { LessonStatus } from "@/features/progress/lesson-status";
import { useProgress } from "@/features/progress/use-progress";
import { getCourseCompletion } from "@/lib/progress/progress";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

import type { NavCourse } from "./nav-model";

interface CourseNavProps {
  courses: NavCourse[];
  activeCourse: string;
  activeLesson: string;
  /** Lets a drawer close itself after the learner picks a lesson. */
  onNavigate?: () => void;
}

export function CourseNav({ courses, activeCourse, activeLesson, onNavigate }: CourseNavProps) {
  const progress = useProgress();
  const activeLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeLink.current?.scrollIntoView({ block: "nearest" });
  }, [activeLesson]);

  return (
    <nav aria-label="Course outline" className="space-y-2">
      {courses.map((course) => {
        const { completed, total, percent } = getCourseCompletion(progress, course);
        const isActiveCourse = course.slug === activeCourse;

        return (
          <details key={course.slug} open={isActiveCourse} className="group rounded-xl border bg-surface">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl p-3 [&::-webkit-details-marker]:hidden">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-text">
                <CourseIcon name={course.icon} className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{course.title}</span>
                <span className="block text-xs text-muted-foreground">
                  {completed} of {total} complete
                </span>
              </span>
              <ChevronDown
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="px-3 pb-2">
              <ProgressBar value={percent} label={`${course.title} progress`} />
            </div>

            <ol className="space-y-0.5 p-2 pt-1">
              {course.lessons.map((lesson) => {
                const active = isActiveCourse && lesson.slug === activeLesson;
                return (
                  <li key={lesson.slug}>
                    <Link
                      prefetch={false}
                      ref={active ? activeLink : undefined}
                      href={routes.lesson(course.slug, lesson.slug)}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                        active && "bg-accent-soft font-medium text-accent-text hover:bg-accent-soft hover:text-accent-text",
                      )}
                    >
                      <LessonStatus
                        courseSlug={course.slug}
                        lessonSlug={lesson.slug}
                        order={lesson.order}
                        size="sm"
                      />
                      <span className="line-clamp-2">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </details>
        );
      })}
    </nav>
  );
}
