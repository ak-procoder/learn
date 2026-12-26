"use client";

import { useEffect, useSyncExternalStore } from "react";

import type { LearnerProgress } from "@/lib/progress/progress";
import type { ProgressWriter } from "@/lib/progress/progress-store";

import { useProgressStore } from "./progress-provider";

/** Subscribes to progress; re-renders only when the snapshot changes. */
export function useProgress(): LearnerProgress {
  const store = useProgressStore();
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
}

/** Write-only access, for components that never need to read progress. */
export function useProgressActions(): ProgressWriter {
  return useProgressStore();
}

/** Remembers the lesson a learner opened so "Continue learning" can resume it. */
export function useTrackVisit(courseSlug: string, lessonSlug: string): void {
  const { markVisited } = useProgressActions();

  useEffect(() => {
    markVisited(courseSlug, lessonSlug);
  }, [markVisited, courseSlug, lessonSlug]);
}
