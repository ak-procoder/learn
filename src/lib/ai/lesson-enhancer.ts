import { splitMarkdownIntoSlides } from "@/lib/markdown-to-slides";
import type { LessonSlide, SlideType } from "@/lib/courses/types";

export interface EnhancedSlide {
  id: string;
  markdown: string;
  type: SlideType;
  layoutHint: "document" | "split-code" | "comparison-grid" | "diagram" | "prompt";
  mermaid?: string;
  speakerNotes: string[];
  takeaway: string;
}

export interface LessonEnhancement {
  slides: EnhancedSlide[];
  answer?: string;
}

export function enhanceLesson(markdown: string, question?: string): LessonEnhancement {
  const slides = splitMarkdownIntoSlides(markdown).map(enhanceSlide);
  const answer = question?.trim()
    ? buildTutorAnswer(question, slides[0])
    : undefined;

  return {
    slides,
    ...(answer ? { answer } : {}),
  };
}

function enhanceSlide(slide: LessonSlide): EnhancedSlide {
  return {
    id: slide.id,
    markdown: slide.markdown,
    type: slide.type,
    layoutHint: getLayoutHint(slide.type),
    ...extractMermaid(slide.markdown),
    speakerNotes: [
      `Introduce the “${slide.title}” concept before showing details.`,
      "Ask the learner for one practical application of the idea.",
    ],
    takeaway: createTakeaway(slide),
  };
}

function getLayoutHint(type: SlideType): EnhancedSlide["layoutHint"] {
  const hints: Record<SlideType, EnhancedSlide["layoutHint"]> = {
    concept: "document",
    "code-walkthrough": "split-code",
    comparison: "comparison-grid",
    architecture: "diagram",
    quiz: "prompt",
  };

  return hints[type];
}

function extractMermaid(markdown: string): Pick<EnhancedSlide, "mermaid"> {
  const mermaid = markdown.match(/```mermaid\s*\n([\s\S]*?)```/)?.[1]?.trim();
  return mermaid ? { mermaid } : {};
}

function createTakeaway(slide: LessonSlide): string {
  const firstSentence = slide.markdown
    .replace(/^#{1,6}\s+.*$/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\s+/g, " ")
    .split(/[.!?]\s/)
    .map((sentence) => sentence.trim())
    .find(Boolean);

  return firstSentence || `Review the key idea in ${slide.title}.`;
}

function buildTutorAnswer(question: string, slide?: EnhancedSlide): string {
  if (!slide) return "Add a lesson section before requesting a tutor response.";

  return `For “${question.trim()}”, start with this focus: ${slide.takeaway}. Then explain it with an example and check that the example matches the current slide type (${slide.type}).`;
}
