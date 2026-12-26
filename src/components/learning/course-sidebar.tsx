"use client";

import Link from "next/link";
import { Check, ChevronDown, Layers } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useLearnerProgress } from "@/hooks/use-learner-progress";
import type { Course } from "@/lib/courses/types";
import { lessonKey } from "@/lib/progress/progress-repository";
import { cn } from "@/lib/utils";

interface CourseSidebarProps {
  courses: Course[];
  activeCourse: string;
  activeLesson: string;
}

export function CourseSidebar({
  courses,
  activeCourse,
  activeLesson,
}: CourseSidebarProps) {
  const [openCourses, setOpenCourses] = useState<string[]>([activeCourse]);
  const { progress } = useLearnerProgress();

  return (
    <aside className="course-sidebar" aria-label="Course navigation">
      <div className="course-sidebar__heading">
        <span className="eyebrow">Learning library</span>
        <h2>Courses</h2>
      </div>

      <nav className="course-tree">
        {courses.map((course) => {
          const isOpen = openCourses.includes(course.slug);
          const completed = course.lessons.filter((lesson) =>
            progress.completedLessons.includes(lessonKey(course.slug, lesson.slug)),
          ).length;
          const percent = course.lessons.length
            ? Math.round((completed / course.lessons.length) * 100)
            : 0;

          return (
            <section className="course-tree__course" key={course.slug}>
              <button
                className="course-tree__course-button"
                type="button"
                onClick={() =>
                  setOpenCourses((current) =>
                    current.includes(course.slug)
                      ? current.filter((slug) => slug !== course.slug)
                      : [...current, course.slug],
                  )
                }
                aria-expanded={isOpen}
              >
                <span className="course-tree__course-icon">
                  <Layers size={17} aria-hidden="true" />
                </span>
                <span className="course-tree__course-copy">
                  <strong>{course.manifest.title}</strong>
                  <span>
                    {completed}/{course.lessons.length} lessons
                  </span>
                </span>
                <ChevronDown
                  className={cn("course-tree__chevron", isOpen && "is-open")}
                  size={16}
                  aria-hidden="true"
                />
              </button>

              <div
                className="course-tree__progress"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${course.manifest.title} progress`}
              >
                <span style={{ width: `${percent}%` }} />
              </div>

              {isOpen && (
                <ol className="course-tree__lessons">
                  {course.lessons.map((lesson) => {
                    const complete = progress.completedLessons.includes(
                      lessonKey(course.slug, lesson.slug),
                    );
                    const active =
                      course.slug === activeCourse && lesson.slug === activeLesson;

                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={`/courses/${course.slug}/${lesson.slug}`}
                          className={cn("course-tree__lesson", active && "is-active")}
                          aria-current={active ? "page" : undefined}
                        >
                          <span
                            className={cn("completion-dot", complete && "is-complete")}
                            aria-label={complete ? "Completed" : "Not completed"}
                          >
                            {complete ? <Check size={12} aria-hidden="true" /> : lesson.order}
                          </span>
                          <span>{lesson.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </nav>

      <Button asChild variant="outline" className="course-sidebar__catalog-link">
        <Link href="/courses">View all courses</Link>
      </Button>
    </aside>
  );
}
