"use client";

import { CircleCheck, Circle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useProgress, useProgressActions } from "@/features/progress/use-progress";
import { isLessonComplete } from "@/lib/progress/progress";
import { cn } from "@/lib/utils";

interface CompleteButtonProps {
  courseSlug: string;
  lessonSlug: string;
  size?: "sm" | "md" | "lg";
  /** Hides the text label on phones; it stays available to screen readers. */
  compactOnPhones?: boolean;
  className?: string;
}

export function CompleteButton({
  courseSlug,
  lessonSlug,
  size = "sm",
  compactOnPhones = false,
  className,
}: CompleteButtonProps) {
  const done = isLessonComplete(useProgress(), courseSlug, lessonSlug);
  const { toggleLesson } = useProgressActions();

  return (
    <Button
      variant={done ? "secondary" : "outline"}
      size={size}
      title={done ? "Completed. Select to undo." : "Mark this lesson complete"}
      className={cn(done && "text-success", compactOnPhones && "max-sm:w-8 max-sm:px-0", className)}
      onClick={() => toggleLesson(courseSlug, lessonSlug)}
    >
      {done ? <CircleCheck aria-hidden="true" /> : <Circle aria-hidden="true" />}
      <span className={cn(compactOnPhones && "sr-only sm:not-sr-only")}>{done ? "Completed" : "Mark complete"}</span>
    </Button>
  );
}
