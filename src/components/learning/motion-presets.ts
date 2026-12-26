import type { TargetAndTransition } from "framer-motion";

import type { SlideType } from "@/lib/courses/types";

interface SlideMotionPreset {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
}

const directional: SlideMotionPreset = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 },
};

const focus: SlideMotionPreset = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.01 },
};

const comparison: SlideMotionPreset = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
};

export const slideMotionPresets: Record<SlideType, SlideMotionPreset> = {
  concept: directional,
  "code-walkthrough": focus,
  comparison,
  architecture: comparison,
  quiz: focus,
};
