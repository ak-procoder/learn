"use client";

import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { slideTypeLabels, type DeckSlide } from "./slide-types";

interface SlideOverviewProps {
  open: boolean;
  slides: DeckSlide[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function SlideOverview({ open, slides, activeIndex, onSelect, onClose }: SlideOverviewProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Slide overview" className="w-[min(56rem,calc(100%-2rem))]">
      <ol className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 lg:grid-cols-4">
        {slides.map((slide, index) => {
          const active = index === activeIndex;
          return (
            <li key={slide.id}>
              <button
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  onSelect(index);
                  onClose();
                }}
                className={cn(
                  "flex h-full w-full cursor-pointer flex-col gap-2 rounded-xl border bg-surface p-3 text-left transition-colors hover:bg-muted",
                  active && "border-accent bg-accent-soft ring-1 ring-accent",
                )}
              >
                <span className="text-xs font-semibold text-muted-foreground tabular-nums">{index + 1}</span>
                <span className="line-clamp-2 text-sm font-medium">{slide.title}</span>
                <span className="mt-auto text-xs text-muted-foreground">{slideTypeLabels[slide.type]}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </Dialog>
  );
}
