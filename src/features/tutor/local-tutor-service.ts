import { enhanceLesson } from "@/lib/ai/lesson-enhancer";

import type { TutorInsight, TutorService, TutorSlideContext } from "./tutor-service";

/** Deterministic, offline assistant. It never leaves the browser and needs no credentials. */
class LocalTutorService implements TutorService {
  getInsight(slide: TutorSlideContext): TutorInsight {
    const [enhanced] = enhanceLesson(slide.markdown).slides;
    return {
      takeaway: enhanced?.takeaway ?? `Review “${slide.title}”.`,
      notes: enhanced?.speakerNotes ?? [],
    };
  }

  quickCheck(slide: TutorSlideContext): string {
    const { takeaway } = this.getInsight(slide);
    return `In your own words, explain: “${takeaway}” Then name one situation where it applies.`;
  }

  async ask(slide: TutorSlideContext, question: string): Promise<string> {
    return enhanceLesson(slide.markdown, question).answer ?? this.quickCheck(slide);
  }
}

export const localTutorService: TutorService = new LocalTutorService();
