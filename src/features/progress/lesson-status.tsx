"use client";

import { Check } from "lucide-react";

import { isLessonComplete } from "@/lib/progress/progress";
import { cn } from "@/lib/utils";

import { useProgress } from "./use-progress";

interface LessonStatusProps {
  courseSlug: string;
  lessonSlug: string;
  /** Number shown while the lesson is incomplete. */
  order: number;
  size?: "sm" | "md";
  className?: string;
}

export function LessonStatus({ courseSlug, lessonSlug, order, size = "md", className }: LessonStatusProps) {
  const complete = isLessonComplete(useProgress(), courseSlug, lessonSlug);

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums",
        size === "md" ? "size-8" : "size-6 text-[0.7rem]",
        complete ? "bg-success-soft text-success" : "bg-muted text-muted-foreground",
        className,
      )}
    >
      {complete ? (
        <>
          <Check className={size === "md" ? "size-4" : "size-3.5"} aria-hidden="true" />
          <span className="sr-only">Completed</span>
        </>
      ) : (
        order
      )}
    </span>
  );
}
