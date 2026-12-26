import type { ReactNode } from "react";

import type { SlideType } from "@/lib/courses";

/** A slide ready to display: Markdown is already rendered on the server. */
export interface DeckSlide {
  id: string;
  title: string;
  type: SlideType;
  /** Raw Markdown, kept for the study assistant. */
  markdown: string;
  content: ReactNode;
}

export interface NextLessonLink {
  href: string;
  title: string;
}

export const slideTypeLabels: Record<SlideType, string> = {
  concept: "Concept",
  "code-walkthrough": "Code walkthrough",
  comparison: "Comparison",
  architecture: "Architecture",
  quiz: "Check yourself",
};
