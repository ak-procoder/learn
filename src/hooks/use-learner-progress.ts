"use client";

import { useMemo, useSyncExternalStore } from "react";

import {
  getProgressSnapshot,
  getServerProgressSnapshot,
  progressRepository,
} from "@/lib/progress/progress-repository";

export function useLearnerProgress() {
  const snapshot = useSyncExternalStore(
    progressRepository.subscribe.bind(progressRepository),
    getProgressSnapshot,
    getServerProgressSnapshot,
  );

  return useMemo(
    () => ({
      progress: JSON.parse(snapshot) as ReturnType<typeof progressRepository.read>,
      toggleLesson: progressRepository.toggleLesson.bind(progressRepository),
      savePosition: progressRepository.savePosition.bind(progressRepository),
    }),
    [snapshot],
  );
}
