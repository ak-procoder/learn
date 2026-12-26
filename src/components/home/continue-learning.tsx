"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useLearnerProgress } from "@/hooks/use-learner-progress";
import type { Course } from "@/lib/courses/types";
import { lessonKey } from "@/lib/progress/progress-repository";

export function ContinueLearning({ courses }: { courses: Course[] }) {
  const { progress } = useLearnerProgress();
  const course = courses.find((candidate) =>
    candidate.lessons.some(
      (lesson) =>
        progress.positions[lessonKey(candidate.slug, lesson.slug)] !== undefined ||
        progress.completedLessons.includes(lessonKey(candidate.slug, lesson.slug)),
    ),
  );

  if (!course) return null;

  const lesson =
    course.lessons.find(
      (candidate) =>
        !progress.completedLessons.includes(lessonKey(course.slug, candidate.slug)),
    ) ?? course.lessons[0];
  if (!lesson) return null;

  return (
    <Link
      className="continue-learning"
      href={`/courses/${course.slug}/${lesson.slug}`}
    >
      <span className="eyebrow">Continue learning</span>
      <span>
        <strong>{course.manifest.title}</strong>
        <small>{lesson.title}</small>
      </span>
      <ArrowRight size={20} aria-hidden="true" />
    </Link>
  );
}
