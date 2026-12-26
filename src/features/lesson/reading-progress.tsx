"use client";

import { useEffect, useState } from "react";

/** Thin bar under the site header showing how far through the article the learner is. */
export function ReadingProgress() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const scrollable = root.scrollHeight - root.clientHeight;
        setPercent(scrollable > 0 ? Math.min(100, (root.scrollTop / scrollable) * 100) : 0);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-14 z-50 h-0.5">
      <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${percent}%` }} />
    </div>
  );
}
