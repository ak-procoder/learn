"use client";

import { Keyboard, LayoutGrid, Maximize, Minimize, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DeckToolbarProps {
  lessonTitle: string;
  slideTitle: string;
  fullscreen: boolean;
  onOverview: () => void;
  onTutor: () => void;
  onFullscreen: () => void;
  onShortcuts: () => void;
}

function ToolButton({
  label,
  shortcut,
  onClick,
  children,
}: {
  label: string;
  shortcut: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      aria-keyshortcuts={shortcut}
      title={`${label} (${shortcut})`}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export function DeckToolbar({
  lessonTitle,
  slideTitle,
  fullscreen,
  onOverview,
  onTutor,
  onFullscreen,
  onShortcuts,
}: DeckToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b px-4 py-2">
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">{lessonTitle}</p>
        <p className="truncate text-sm font-medium">{slideTitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        <ToolButton label="Slide overview" shortcut="G" onClick={onOverview}>
          <LayoutGrid aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Study assistant" shortcut="T" onClick={onTutor}>
          <Sparkles aria-hidden="true" />
        </ToolButton>
        <ToolButton label={fullscreen ? "Exit fullscreen" : "Fullscreen"} shortcut="F" onClick={onFullscreen}>
          {fullscreen ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
        </ToolButton>
        <ToolButton label="Keyboard shortcuts" shortcut="?" onClick={onShortcuts}>
          <Keyboard aria-hidden="true" />
        </ToolButton>
      </div>
    </div>
  );
}
