export interface TutorSlideContext {
  title: string;
  markdown: string;
}

export interface TutorInsight {
  takeaway: string;
  notes: string[];
}

/**
 * What the UI needs from a study assistant. The offline implementation and any future
 * model-backed one are interchangeable, so the panel never knows which it is using.
 */
export interface TutorService {
  getInsight(slide: TutorSlideContext): TutorInsight;
  quickCheck(slide: TutorSlideContext): string;
  ask(slide: TutorSlideContext, question: string): Promise<string>;
}
