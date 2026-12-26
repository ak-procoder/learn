"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "input, textarea, select, [contenteditable='true'], [contenteditable='']";
const ACTIVATABLE = "button, a, summary, [role='button']";

type HotkeyHandler = (event: KeyboardEvent) => void;
export type HotkeyMap = Record<string, HotkeyHandler>;

/**
 * Binds single-key shortcuts to the window. Keys match `event.key` (lowercased).
 * Typing in fields and modifier chords are ignored so browser shortcuts keep working,
 * and Space/Enter on a focused control still activates that control.
 */
export function useHotkeys(bindings: HotkeyMap, enabled = true): void {
  const bindingsRef = useRef(bindings);

  useEffect(() => {
    bindingsRef.current = bindings;
  });

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(INTERACTIVE)) return;
      if ((event.key === " " || event.key === "Enter") && target?.closest(ACTIVATABLE)) return;

      const handler = bindingsRef.current[event.key.toLowerCase()];
      if (!handler) return;

      event.preventDefault();
      handler(event);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
