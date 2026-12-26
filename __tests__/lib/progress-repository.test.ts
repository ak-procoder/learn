import {
  lessonKey,
  LocalStorageProgressRepository,
} from "@/lib/progress/progress-repository";

describe("LocalStorageProgressRepository", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("toggles a completed lesson and persists it", () => {
    const repository = new LocalStorageProgressRepository();

    repository.toggleLesson("course", "lesson");
    expect(repository.read().completedLessons).toContain("course/lesson");

    repository.toggleLesson("course", "lesson");
    expect(repository.read().completedLessons).not.toContain("course/lesson");
  });

  test("stores a non-negative slide position", () => {
    const repository = new LocalStorageProgressRepository();

    repository.savePosition("course", "lesson", 4);
    repository.savePosition("course", "lesson", -1);

    expect(repository.read().positions[lessonKey("course", "lesson")]).toBe(0);
  });

  test("recovers from malformed local storage", () => {
    const repository = new LocalStorageProgressRepository();
    window.localStorage.setItem("procoder:progress:v1", "not-json");

    expect(repository.read()).toEqual({ completedLessons: [], positions: {} });
  });
});
