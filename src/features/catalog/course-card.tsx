import { Clock } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Course } from "@/lib/courses";
import { formatDuration, getTotalMinutes } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";
import { CourseProgressMeter } from "@/features/progress/course-progress-meter";

import { CourseIcon } from "./course-icon";

export function CourseCard({ course }: { course: Course }) {
  const { slug, manifest, lessons } = course;

  return (
    <article className="group relative flex w-full flex-col gap-5 rounded-2xl border bg-surface p-6 transition-colors focus-within:border-accent/60 hover:border-accent/60">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent-text">
          <CourseIcon name={manifest.icon} className="size-5" />
        </span>
        <Badge>{lessons.length} lessons</Badge>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold tracking-tight text-balance">
          <Link href={routes.course(slug)} className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-2xl">
            {manifest.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {manifest.description}
        </p>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="size-3.5" aria-hidden="true" />
        {formatDuration(getTotalMinutes(course))}
      </p>

      <CourseProgressMeter
        title={manifest.title}
        course={{ slug, lessons: lessons.map(({ slug: lessonSlug }) => ({ slug: lessonSlug })) }}
      />
    </article>
  );
}
