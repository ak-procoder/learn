"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import { DeckProgress } from "./deck-progress";

interface DeckFooterProps {
  index: number;
  total: number;
  isFirst: boolean;
  isLast: boolean;
  finishLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
}

export function DeckFooter({
  index,
  total,
  isFirst,
  isLast,
  finishLabel,
  onPrevious,
  onNext,
  onFinish,
}: DeckFooterProps) {
  return (
    <div className="space-y-3 border-t px-4 py-3">
      <DeckProgress index={index} total={total} />
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={onPrevious} disabled={isFirst} aria-label="Previous slide">
          <ArrowLeft aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <p className="text-sm text-muted-foreground tabular-nums" aria-hidden="true">
          {index + 1} / {total}
        </p>

        {isLast ? (
          <Button onClick={onFinish}>
            {finishLabel}
            <Check aria-hidden="true" />
          </Button>
        ) : (
          <Button onClick={onNext} aria-label="Next slide">
            <span className="hidden sm:inline">Next</span>
            <ArrowRight aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
