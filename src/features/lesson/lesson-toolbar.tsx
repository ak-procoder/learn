"use client";

import { PanelLeft } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Dialog } from "@/components/ui/dialog";
import { routes } from "@/lib/routes";

import { CompleteButton } from "./complete-button";
import { CourseNav } from "./course-nav";
import type { NavCourse } from "./nav-model";
import { ViewSwitch } from "./view-switch";

interface LessonToolbarProps {
  courses: NavCourse[];
  courseSlug: string;
  courseTitle: string;
  lessonSlug: string;
  lessonTitle: string;
}

export function LessonToolbar({ courses, courseSlug, courseTitle, lessonSlug, lessonTitle }: LessonToolbarProps) {
  const [outlineOpen, setOutlineOpen] = useState(false);
  const closeOutline = useCallback(() => setOutlineOpen(false), []);

  return (
    <div className="sticky top-14 z-30 border-b bg-background/85 backdrop-blur-md">
      <Container size="wide" className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label="Open course outline"
          aria-haspopup="dialog"
          onClick={() => setOutlineOpen(true)}
        >
          <PanelLeft aria-hidden="true" />
        </Button>

        <div className="min-w-40 flex-1">
          <Link
            href={routes.course(courseSlug)}
            className="block truncate text-xs text-muted-foreground hover:text-foreground"
          >
            {courseTitle}
          </Link>
          <p className="truncate text-sm font-semibold">{lessonTitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <ViewSwitch courseSlug={courseSlug} lessonSlug={lessonSlug} />
          <CompleteButton courseSlug={courseSlug} lessonSlug={lessonSlug} compactOnPhones />
        </div>
      </Container>

      <Dialog open={outlineOpen} onClose={closeOutline} title="Course outline" placement="left">
        <div className="p-4">
          <CourseNav
            courses={courses}
            activeCourse={courseSlug}
            activeLesson={lessonSlug}
            onNavigate={closeOutline}
          />
        </div>
      </Dialog>
    </div>
  );
}
