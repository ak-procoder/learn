"use client";

import { m } from "framer-motion";

interface DeckProgressProps {
  index: number;
  total: number;
}

/** One segment per slide; the current slide's marker glides between segments via layoutId. */
export function DeckProgress({ index, total }: DeckProgressProps) {
  return (
    <div
      role="progressbar"
      aria-label="Slide progress"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={index + 1}
      aria-valuetext={`Slide ${index + 1} of ${total}`}
      className="flex h-2 items-center gap-0.5"
    >
      {Array.from({ length: total }, (_, slide) => (
        <span
          key={slide}
          className={`relative h-1 flex-1 rounded-full transition-colors ${slide <= index ? "bg-accent" : "bg-muted"}`}
        >
          {slide === index && (
            <m.span
              layoutId="deck-progress-marker"
              className="absolute -inset-y-0.5 inset-x-0 rounded-full bg-accent ring-2 ring-accent/30"
              transition={{ type: "spring", stiffness: 500, damping: 40 }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
