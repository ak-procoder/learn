import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { routes } from "@/lib/routes";

import { CompleteButton } from "./complete-button";

interface PagerLesson {
  slug: string;
  title: string;
}

interface LessonPagerProps {
  courseSlug: string;
  lessonSlug: string;
  previous?: PagerLesson;
  next?: PagerLesson;
}

const cardClass =
  "group flex flex-col gap-1 rounded-xl border bg-surface p-4 transition-colors hover:border-accent/60";

export function LessonPager({ courseSlug, lessonSlug, previous, next }: LessonPagerProps) {
  return (
    <nav aria-label="Lesson navigation" className="mt-16 border-t pt-8">
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-muted p-6 text-center">
        <p className="font-medium">Finished this lesson?</p>
        <CompleteButton courseSlug={courseSlug} lessonSlug={lessonSlug} size="md" />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link href={routes.lesson(courseSlug, previous.slug)} className={cardClass}>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Previous
            </span>
            <span className="font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={routes.lesson(courseSlug, next.slug)} className={`${cardClass} sm:items-end sm:text-right`}>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              Next
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="font-medium">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
