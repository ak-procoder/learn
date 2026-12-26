"use client";

import { AnimatePresence, m } from "framer-motion";
import type { HTMLAttributes } from "react";

import { Badge } from "@/components/ui/badge";

import { slidePresets, slideTransition } from "./motion-presets";
import { slideTypeLabels, type DeckSlide } from "./slide-types";
import type { Direction } from "./use-slide-index";

interface SlideStageProps extends HTMLAttributes<HTMLDivElement> {
  slide: DeckSlide;
  index: number;
  total: number;
  direction: Direction;
}

export function SlideStage({ slide, index, total, direction, ...rest }: SlideStageProps) {
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden" {...rest}>
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <m.article
          key={slide.id}
          custom={direction}
          variants={slidePresets[slide.type]}
          initial="enter"
          animate="center"
          exit="exit"
          transition={slideTransition}
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${total}: ${slide.title}`}
          tabIndex={0}
          className="absolute inset-0 overflow-y-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col justify-center px-6 py-10 sm:px-12">
            <Badge tone="accent" className="mb-6 self-start">
              {slideTypeLabels[slide.type]}
            </Badge>
            {slide.content}
          </div>
        </m.article>
      </AnimatePresence>
    </div>
  );
}
