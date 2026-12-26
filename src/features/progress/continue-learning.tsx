"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

import { routes } from "@/lib/routes";
import type { Course } from "@/lib/courses";
import { getResumeTarget } from "@/lib/progress/progress";

import { useProgress } from "./use-progress";

/** Shows the lesson the learner opened last; renders nothing for first-time visitors. */
export function ContinueLearning({ courses }: { courses: Pick<Course, "slug" | "lessons" | "manifest">[] }) {
  const target = getResumeTarget(useProgress(), courses);
  if (!target) return null;

  return (
    <Link
      href={routes.lesson(target.course.slug, target.lesson.slug)}
      className="group flex items-center gap-4 rounded-2xl border bg-surface p-4 transition-colors hover:border-accent/60"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
        <Play className="size-4 fill-current" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Continue where you left off
        </span>
        <span className="mt-0.5 block truncate font-semibold">{target.lesson.title}</span>
        <span className="block truncate text-sm text-muted-foreground">{target.course.manifest.title}</span>
      </span>
      <ArrowRight
        className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
