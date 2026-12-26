"use client";

import { useTrackVisit } from "@/features/progress/use-progress";

/** Renders nothing; records the open lesson so the home page can offer to resume it. */
export function TrackVisit({ courseSlug, lessonSlug }: { courseSlug: string; lessonSlug: string }) {
  useTrackVisit(courseSlug, lessonSlug);
  return null;
}
