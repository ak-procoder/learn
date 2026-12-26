"use client";

import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { useProgress } from "@/features/progress/use-progress";
import { getNextStep } from "@/lib/progress/progress";
import { routes } from "@/lib/routes";

interface StartCourseButtonProps {
  course: { slug: string; lessons: readonly { slug: string; title: string }[] };
}

const labels = { start: "Start course", continue: "Continue course", review: "Review course" } as const;

export function StartCourseButton({ course }: StartCourseButtonProps) {
  const step = getNextStep(useProgress(), course);
  if (!step) return null;

  return (
    <div>
      <ButtonLink href={routes.lesson(course.slug, step.lesson.slug)} size="lg">
        {labels[step.kind]}
        <ArrowRight aria-hidden="true" />
      </ButtonLink>
      <p className="mt-3 text-sm text-muted-foreground">
        {step.kind === "review" ? "You have completed every lesson." : `Up next: ${step.lesson.title}`}
      </p>
    </div>
  );
}
