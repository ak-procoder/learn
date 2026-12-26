import {
  filterCourses,
  formatDuration,
  getAdjacentLessons,
  getTotalMinutes,
} from "@/lib/courses/selectors";
import {
  EMPTY_PROGRESS,
  getCourseCompletion,
  getNextStep,
  getResumeTarget,
  type LearnerProgress,
} from "@/lib/progress/progress";

import { makeCourse } from "../support/fixtures";

const course = makeCourse("networks", 3, "Computer Networks");

const progress = (overrides: Partial<LearnerProgress>): LearnerProgress => ({ ...EMPTY_PROGRESS, ...overrides });

describe("course selectors", () => {
  test("totals and formats duration", () => {
    expect(getTotalMinutes(course)).toBe(30);
    expect(formatDuration(45)).toBe("45 min");
    expect(formatDuration(120)).toBe("2 hr");
    expect(formatDuration(135)).toBe("2 hr 15 min");
  });

  test("finds neighbouring lessons", () => {
    expect(getAdjacentLessons(course, "02-lesson")).toMatchObject({
      index: 1,
      previous: { slug: "01-lesson" },
      next: { slug: "03-lesson" },
    });
    expect(getAdjacentLessons(course, "01-lesson")?.previous).toBeUndefined();
    expect(getAdjacentLessons(course, "missing")).toBeUndefined();
  });

  test("filters by every search term across title, description, and lessons", () => {
    const cloud = makeCourse("cloud", 2, "Cloud Computing");
    expect(filterCourses([course, cloud], "cloud").map((c) => c.slug)).toEqual(["cloud"]);
    expect(filterCourses([course, cloud], "lesson 2")).toHaveLength(2);
    expect(filterCourses([course, cloud], "networks routing")).toEqual([]);
    expect(filterCourses([course, cloud], "  ")).toHaveLength(2);
  });
});

describe("progress selectors", () => {
  test("computes course completion", () => {
    const done = progress({ completedLessons: ["networks/01-lesson", "networks/02-lesson"] });
    expect(getCourseCompletion(done, course)).toEqual({ completed: 2, total: 3, percent: 67 });
  });

  test("suggests starting, continuing, or reviewing", () => {
    expect(getNextStep(EMPTY_PROGRESS, course)).toMatchObject({ kind: "start", lesson: { slug: "01-lesson" } });

    const partway = progress({ completedLessons: ["networks/01-lesson"] });
    expect(getNextStep(partway, course)).toMatchObject({ kind: "continue", lesson: { slug: "02-lesson" } });

    const finished = progress({
      completedLessons: course.lessons.map((lesson) => `networks/${lesson.slug}`),
    });
    expect(getNextStep(finished, course)).toMatchObject({ kind: "review", lesson: { slug: "01-lesson" } });
  });

  test("resumes the last visited, incomplete lesson", () => {
    const visited = progress({
      completedLessons: ["networks/01-lesson"],
      lastVisited: { courseSlug: "networks", lessonSlug: "03-lesson", at: 1 },
    });
    expect(getNextStep(visited, course)?.lesson.slug).toBe("03-lesson");
  });

  test("finds a resume target only when the lesson still exists", () => {
    const target = progress({ lastVisited: { courseSlug: "networks", lessonSlug: "02-lesson", at: 1 } });
    expect(getResumeTarget(target, [course])?.lesson.slug).toBe("02-lesson");

    const stale = progress({ lastVisited: { courseSlug: "networks", lessonSlug: "gone", at: 1 } });
    expect(getResumeTarget(stale, [course])).toBeUndefined();
    expect(getResumeTarget(EMPTY_PROGRESS, [course])).toBeUndefined();
  });
});
