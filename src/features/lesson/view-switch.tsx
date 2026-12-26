"use client";

import { BookOpen, Presentation } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface ViewSwitchProps {
  courseSlug: string;
  lessonSlug: string;
}

const itemClass =
  "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

/** Two real links (not tabs), so each view has its own shareable URL and back-button history. */
export function ViewSwitch({ courseSlug, lessonSlug }: ViewSwitchProps) {
  const inSlides = /\/slides\/?$/.test(usePathname());

  return (
    <nav aria-label="Lesson view" className="inline-flex rounded-lg border bg-muted p-0.5">
      <Link
        prefetch={false}
        href={routes.lesson(courseSlug, lessonSlug)}
        aria-current={inSlides ? undefined : "page"}
        className={cn(itemClass, !inSlides && "bg-surface text-foreground shadow-sm")}
      >
        <BookOpen className="size-4" aria-hidden="true" />
        Read
      </Link>
      <Link
        prefetch={false}
        href={routes.slides(courseSlug, lessonSlug)}
        aria-current={inSlides ? "page" : undefined}
        className={cn(itemClass, inSlides && "bg-surface text-foreground shadow-sm")}
      >
        <Presentation className="size-4" aria-hidden="true" />
        Slides
      </Link>
    </nav>
  );
}
