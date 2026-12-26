"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Placement = "center" | "left" | "right";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  placement?: Placement;
  children: ReactNode;
  className?: string;
}

const placementClasses: Record<Placement, string> = {
  center:
    "m-auto max-h-[85dvh] w-[min(44rem,calc(100%-2rem))] rounded-2xl",
  left: "my-0 mr-auto ml-0 h-dvh max-h-dvh w-[min(22rem,90vw)] rounded-r-2xl",
  right: "my-0 ml-auto mr-0 h-dvh max-h-dvh w-[min(26rem,92vw)] rounded-l-2xl",
};

/** Modal built on the native <dialog>: focus trapping, Esc, and top-layer for free. */
export function Dialog({
  open,
  onClose,
  title,
  placement = "center",
  children,
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        "overflow-hidden border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-fade-in",
        placementClasses[placement],
        className,
      )}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b px-5 py-3">
          <h2 id={titleId} className="text-base font-semibold tracking-tight">
            {title}
          </h2>
          <Button variant="ghost" size="icon" aria-label={`Close ${title}`} onClick={onClose}>
            <X />
          </Button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">{open ? children : null}</div>
      </div>
    </dialog>
  );
}
