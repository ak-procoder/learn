"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

import { useProgress, useProgressActions } from "@/features/progress/use-progress";
import { lessonKey } from "@/lib/progress/progress";

import { routes } from "@/lib/routes";

import { formatSlideHash, readSlideIndex, slideHashStore } from "./slide-hash-store";

export type Direction = 1 | -1;

interface UseSlideIndexOptions {
  total: number;
  courseSlug: string;
  lessonSlug: string;
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(max, 0));

/**
 * Current slide = URL hash, falling back to the saved position, falling back to the first slide.
 * There is no duplicated local state, so refresh, back, and shared links all agree.
 */
export function useSlideIndex({ total, courseSlug, lessonSlug }: UseSlideIndexOptions) {
  const location = useSyncExternalStore(
    slideHashStore.subscribe,
    slideHashStore.getSnapshot,
    slideHashStore.getServerSnapshot,
  );
  const saved = useProgress().positions[lessonKey(courseSlug, lessonSlug)];
  const { savePosition } = useProgressActions();
  const [direction, setDirection] = useState<Direction>(1);

  const last = total - 1;
  const fromUrl = readSlideIndex(location, routes.slides(courseSlug, lessonSlug));
  const index = clamp(fromUrl ?? saved ?? 0, last);

  const goTo = useCallback(
    (target: number) => {
      const next = clamp(target, last);
      if (next === index) return;

      setDirection(next > index ? 1 : -1);
      slideHashStore.set(formatSlideHash(next));
      savePosition(courseSlug, lessonSlug, next);
    },
    [index, last, savePosition, courseSlug, lessonSlug],
  );

  return {
    index,
    direction,
    goTo,
    next: useCallback(() => goTo(index + 1), [goTo, index]),
    previous: useCallback(() => goTo(index - 1), [goTo, index]),
    isFirst: index === 0,
    isLast: index === last,
  };
}
