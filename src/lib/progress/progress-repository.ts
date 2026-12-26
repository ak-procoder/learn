export interface LearnerProgress {
  completedLessons: string[];
  positions: Record<string, number>;
}

export interface ProgressRepository {
  read(): LearnerProgress;
  toggleLesson(courseSlug: string, lessonSlug: string): LearnerProgress;
  savePosition(courseSlug: string, lessonSlug: string, slideIndex: number): LearnerProgress;
  subscribe(listener: () => void): () => void;
}

const STORAGE_KEY = "procoder:progress:v1";
const CHANGE_EVENT = "procoder:progress-change";
const EMPTY_PROGRESS: LearnerProgress = { completedLessons: [], positions: {} };

export class LocalStorageProgressRepository implements ProgressRepository {
  read(): LearnerProgress {
    if (typeof window === "undefined") return EMPTY_PROGRESS;

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_PROGRESS;

    try {
      return parseProgress(JSON.parse(stored));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      return EMPTY_PROGRESS;
    }
  }

  toggleLesson(courseSlug: string, lessonSlug: string): LearnerProgress {
    const current = this.read();
    const key = lessonKey(courseSlug, lessonSlug);
    const completedLessons = current.completedLessons.includes(key)
      ? current.completedLessons.filter((lesson) => lesson !== key)
      : [...current.completedLessons, key];

    return this.write({ ...current, completedLessons });
  }

  savePosition(
    courseSlug: string,
    lessonSlug: string,
    slideIndex: number,
  ): LearnerProgress {
    const current = this.read();
    return this.write({
      ...current,
      positions: {
        ...current.positions,
        [lessonKey(courseSlug, lessonSlug)]: Math.max(0, slideIndex),
      },
    });
  }

  subscribe(listener: () => void): () => void {
    if (typeof window === "undefined") return () => undefined;
    window.addEventListener("storage", listener);
    window.addEventListener(CHANGE_EVENT, listener);
    return () => {
      window.removeEventListener("storage", listener);
      window.removeEventListener(CHANGE_EVENT, listener);
    };
  }

  private write(progress: LearnerProgress): LearnerProgress {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
    return progress;
  }
}

export const progressRepository = new LocalStorageProgressRepository();

export function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

export function getProgressSnapshot(): string {
  return JSON.stringify(progressRepository.read());
}

export function getServerProgressSnapshot(): string {
  return JSON.stringify(EMPTY_PROGRESS);
}

function parseProgress(value: unknown): LearnerProgress {
  if (!isRecord(value)) return EMPTY_PROGRESS;

  const completedLessons = Array.isArray(value.completedLessons)
    ? value.completedLessons.filter((item): item is string => typeof item === "string")
    : [];
  const positions = isRecord(value.positions)
    ? Object.fromEntries(
        Object.entries(value.positions).filter(
          (entry): entry is [string, number] =>
            typeof entry[1] === "number" && Number.isInteger(entry[1]) && entry[1] >= 0,
        ),
      )
    : {};

  return { completedLessons, positions };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
