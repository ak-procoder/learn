import type { Course } from "@/lib/courses";
import { LocalStorageProgressStore, type KeyValueStorage } from "@/lib/progress/progress-store";

export function makeCourse(slug: string, lessonCount = 3, title = `Course ${slug}`): Course {
  return {
    slug,
    manifest: {
      title,
      description: `Learn ${slug} step by step.`,
      order: 1,
      icon: "Layers",
    },
    lessons: Array.from({ length: lessonCount }, (_, index) => ({
      slug: `0${index + 1}-lesson`,
      title: `Lesson ${index + 1}`,
      summary: `Summary ${index + 1}`,
      duration: 10,
      order: index + 1,
    })),
  };
}

function memoryStorage(initial: Record<string, string> = {}): KeyValueStorage & {
  data: Map<string, string>;
} {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  };
}

export function makeStore(initial?: Record<string, string>) {
  const storage = memoryStorage(initial);
  return { storage, store: new LocalStorageProgressStore(storage) };
}
