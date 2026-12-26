import type { Variants } from "framer-motion";

import type { SlideType } from "@/lib/courses";

/** `custom` is the travel direction: 1 when moving forward, -1 when moving back. */
const shift = (axis: "x" | "y", distance: number): Variants => ({
  enter: (direction: number) => ({ opacity: 0, [axis]: direction * distance }),
  center: { opacity: 1, [axis]: 0 },
  exit: (direction: number) => ({ opacity: 0, [axis]: direction * -distance }),
});

const focus: Variants = {
  enter: { opacity: 0, scale: 0.97 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
};

/**
 * Motion per slide type. Add a type to SlideType and one entry here;
 * the stage never needs to change (open for extension, closed for modification).
 */
export const slidePresets: Record<SlideType, Variants> = {
  concept: shift("x", 40),
  "code-walkthrough": shift("y", 24),
  comparison: shift("x", 24),
  architecture: focus,
  quiz: focus,
};

export const slideTransition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] } as const;
