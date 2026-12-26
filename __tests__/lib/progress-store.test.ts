import { EMPTY_PROGRESS } from "@/lib/progress/progress";
import { LocalStorageProgressStore, PROGRESS_STORAGE_KEY } from "@/lib/progress/progress-store";

import { makeStore } from "../support/fixtures";

describe("LocalStorageProgressStore", () => {
  test("toggles completion and persists it", () => {
    const { store, storage } = makeStore();

    store.toggleLesson("course", "lesson");
    expect(store.getSnapshot().completedLessons).toEqual(["course/lesson"]);
    expect(JSON.parse(storage.data.get(PROGRESS_STORAGE_KEY)!).completedLessons).toEqual(["course/lesson"]);

    store.toggleLesson("course", "lesson");
    expect(store.getSnapshot().completedLessons).toEqual([]);
  });

  test("returns a stable snapshot until something changes", () => {
    const { store } = makeStore();
    const first = store.getSnapshot();

    expect(store.getSnapshot()).toBe(first);
    store.savePosition("course", "lesson", 2);
    expect(store.getSnapshot()).not.toBe(first);
  });

  test("notifies subscribers and stops after unsubscribe", () => {
    const { store } = makeStore();
    const listener = jest.fn();
    const unsubscribe = store.subscribe(listener);

    store.toggleLesson("course", "lesson");
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    store.toggleLesson("course", "lesson");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  test("ignores a repeated position and clamps negative ones", () => {
    const { store } = makeStore();
    const listener = jest.fn();
    store.subscribe(listener);

    store.savePosition("course", "lesson", 3);
    store.savePosition("course", "lesson", 3);
    expect(listener).toHaveBeenCalledTimes(1);

    store.savePosition("course", "lesson", -4);
    expect(store.getSnapshot().positions["course/lesson"]).toBe(0);
  });

  test("records the last visited lesson only when it changes", () => {
    const { store } = makeStore();
    const listener = jest.fn();
    store.subscribe(listener);

    store.markVisited("course", "a");
    store.markVisited("course", "a");
    store.markVisited("course", "b");

    expect(listener).toHaveBeenCalledTimes(2);
    expect(store.getSnapshot().lastVisited).toMatchObject({ courseSlug: "course", lessonSlug: "b" });
  });

  test("recovers from corrupted storage", () => {
    const { store, storage } = makeStore({ [PROGRESS_STORAGE_KEY]: "{not json" });

    expect(store.getSnapshot()).toEqual(EMPTY_PROGRESS);
    expect(storage.data.has(PROGRESS_STORAGE_KEY)).toBe(false);
  });

  test("keeps only well-formed entries from stored data", () => {
    const { store } = makeStore({
      [PROGRESS_STORAGE_KEY]: JSON.stringify({
        completedLessons: ["a/b", 7],
        positions: { "a/b": 2, "a/c": -1, "a/d": "x" },
        lastVisited: { courseSlug: "a" },
      }),
    });

    expect(store.getSnapshot()).toEqual({
      completedLessons: ["a/b"],
      positions: { "a/b": 2 },
      lastVisited: null,
    });
  });

  test("reloads when another tab changes storage", () => {
    const { storage } = makeStore();
    let fire: () => void = () => undefined;
    const store = new LocalStorageProgressStore(storage, {
      addEventListener: (_type, listener) => void (fire = listener),
      removeEventListener: () => undefined,
    });
    const listener = jest.fn();
    store.subscribe(listener);
    expect(store.getSnapshot().completedLessons).toEqual([]);

    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({ completedLessons: ["x/y"], positions: {} }));
    fire();

    expect(listener).toHaveBeenCalled();
    expect(store.getSnapshot().completedLessons).toEqual(["x/y"]);
  });

  test("works without storage", () => {
    const store = new LocalStorageProgressStore(null);
    store.toggleLesson("course", "lesson");
    expect(store.getSnapshot().completedLessons).toEqual(["course/lesson"]);
  });
});
