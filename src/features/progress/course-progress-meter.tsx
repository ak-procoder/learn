"use client";

import { ProgressBar } from "@/components/ui/progress-bar";
import type { CourseRef } from "@/lib/progress/progress";
import { getCourseCompletion } from "@/lib/progress/progress";

import { useProgress } from "./use-progress";

interface CourseProgressMeterProps {
  course: CourseRef;
  title: string;
}

export function CourseProgressMeter({ course, title }: CourseProgressMeterProps) {
  const progress = useProgress();
  const { completed, total, percent } = getCourseCompletion(progress, course);

  return (
    <div>
      <ProgressBar
        value={percent}
        label={`${title} progress`}
        tone={completed === total && total > 0 ? "success" : "accent"}
      />
      <p className="mt-2 text-xs text-muted-foreground">
        {completed} of {total} lessons complete
      </p>
    </div>
  );
}
