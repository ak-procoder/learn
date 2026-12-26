"use client";

import { Check, MonitorPlay, Text } from "lucide-react";
import { useState } from "react";

import type { Course, Lesson } from "@/lib/courses/types";
import { lessonKey } from "@/lib/progress/progress-repository";
import { cn } from "@/lib/utils";
import { useLearnerProgress } from "@/hooks/use-learner-progress";

import { CourseSidebar } from "./course-sidebar";
import { ReadingView } from "./reading-view";
import { SlideViewer } from "./slide-viewer";

interface LessonExperienceProps {
  courses: Course[];
  course: Course;
  lesson: Lesson;
  previousLesson?: Lesson;
  nextLesson?: Lesson;
}

type LessonView = "reading" | "slides";

export function LessonExperience({
  courses,
  course,
  lesson,
  previousLesson,
  nextLesson,
}: LessonExperienceProps) {
  const [view, setView] = useState<LessonView>("reading");
  const { progress, toggleLesson } = useLearnerProgress();
  const complete = progress.completedLessons.includes(
    lessonKey(course.slug, lesson.slug),
  );

  return (
    <div className="lesson-shell">
      <CourseSidebar
        courses={courses}
        activeCourse={course.slug}
        activeLesson={lesson.slug}
      />

      <section className="lesson-workspace">
        <header className="lesson-toolbar">
          <div>
            <p className="eyebrow">{course.manifest.title}</p>
            <h1>{lesson.title}</h1>
          </div>

          <div className="lesson-toolbar__actions">
            <div className="view-toggle" role="group" aria-label="Lesson view">
              <button
                type="button"
                className={cn(view === "reading" && "is-active")}
                onClick={() => setView("reading")}
                aria-pressed={view === "reading"}
              >
                <Text size={16} aria-hidden="true" />
                Reading
              </button>
              <button
                type="button"
                className={cn(view === "slides" && "is-active")}
                onClick={() => setView("slides")}
                aria-pressed={view === "slides"}
              >
                <MonitorPlay size={16} aria-hidden="true" />
                Slides
              </button>
            </div>

            <button
              type="button"
              className={cn("completion-button", complete && "is-complete")}
              onClick={() => toggleLesson(course.slug, lesson.slug)}
            >
              <Check size={16} aria-hidden="true" />
              {complete ? "Completed" : "Mark complete"}
            </button>
          </div>
        </header>

        {view === "reading" ? (
          <ReadingView
            lesson={lesson}
            previousLesson={previousLesson}
            nextLesson={nextLesson}
          />
        ) : (
          <SlideViewer lesson={lesson} />
        )}
      </section>
    </div>
  );
}
