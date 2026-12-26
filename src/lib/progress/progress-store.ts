import { EMPTY_PROGRESS, lessonKey, type LearnerProgress } from "./progress";

/** Read side: what components need to render progress. */
interface ProgressReader {
  getSnapshot(): LearnerProgress;
  getServerSnapshot(): LearnerProgress;
  subscribe(listener: () => void): () => void;
}

/** Write side: what components need to change progress. */
export interface ProgressWriter {
  toggleLesson(courseSlug: string, lessonSlug: string): void;
  savePosition(courseSlug: string, lessonSlug: string, slideIndex: number): void;
  markVisited(courseSlug: string, lessonSlug: string): void;
}

export interface ProgressStore extends ProgressReader, ProgressWriter {}

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

interface StorageEventSource {
  addEventListener(type: "storage", listener: () => void): void;
  removeEventListener(type: "storage", listener: () => void): void;
}

export const PROGRESS_STORAGE_KEY = "procoder:progress:v1";

export class LocalStorageProgressStore implements ProgressStore {
  private snapshot: LearnerProgress | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly storage: KeyValueStorage | null,
    private readonly events: StorageEventSource | null = null,
  ) {}

  getSnapshot = (): LearnerProgress => {
    this.snapshot ??= this.load();
    return this.snapshot;
  };

  getServerSnapshot = (): LearnerProgress => EMPTY_PROGRESS;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    if (this.listeners.size === 1) {
      this.events?.addEventListener("storage", this.onExternalChange);
    }

    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) {
        this.events?.removeEventListener("storage", this.onExternalChange);
      }
    };
  };

  toggleLesson = (courseSlug: string, lessonSlug: string): void => {
    const current = this.getSnapshot();
    const key = lessonKey(courseSlug, lessonSlug);
    const completedLessons = current.completedLessons.includes(key)
      ? current.completedLessons.filter((entry) => entry !== key)
      : [...current.completedLessons, key];

    this.commit({ ...current, completedLessons });
  };

  savePosition = (courseSlug: string, lessonSlug: string, slideIndex: number): void => {
    const current = this.getSnapshot();
    const key = lessonKey(courseSlug, lessonSlug);
    const position = Math.max(0, Math.trunc(slideIndex));
    if (current.positions[key] === position) return;

    this.commit({ ...current, positions: { ...current.positions, [key]: position } });
  };

  markVisited = (courseSlug: string, lessonSlug: string): void => {
    const current = this.getSnapshot();
    const visited = current.lastVisited;
    if (visited?.courseSlug === courseSlug && visited.lessonSlug === lessonSlug) return;

    this.commit({ ...current, lastVisited: { courseSlug, lessonSlug, at: Date.now() } });
  };

  private onExternalChange = (): void => {
    this.snapshot = null;
    this.notify();
  };

  private commit(next: LearnerProgress): void {
    this.snapshot = next;
    try {
      this.storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be full or blocked; progress still works for this session.
    }
    this.notify();
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  private load(): LearnerProgress {
    if (!this.storage) return EMPTY_PROGRESS;

    try {
      const stored = this.storage.getItem(PROGRESS_STORAGE_KEY);
      return stored ? parseProgress(JSON.parse(stored)) : EMPTY_PROGRESS;
    } catch {
      this.storage.removeItem(PROGRESS_STORAGE_KEY);
      return EMPTY_PROGRESS;
    }
  }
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
  const visited = value.lastVisited;
  const lastVisited =
    isRecord(visited) &&
    typeof visited.courseSlug === "string" &&
    typeof visited.lessonSlug === "string" &&
    typeof visited.at === "number"
      ? { courseSlug: visited.courseSlug, lessonSlug: visited.lessonSlug, at: visited.at }
      : null;

  return { completedLessons, positions, lastVisited };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
