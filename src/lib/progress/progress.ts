/** The minimal course shape progress logic needs; real courses satisfy it structurally. */
export interface CourseRef<L extends { slug: string } = { slug: string }> {
  slug: string;
  lessons: readonly L[];
}

interface LastVisited {
  courseSlug: string;
  lessonSlug: string;
  at: number;
}

export interface LearnerProgress {
  readonly completedLessons: readonly string[];
  readonly positions: Readonly<Record<string, number>>;
  readonly lastVisited: LastVisited | null;
}

export const EMPTY_PROGRESS: LearnerProgress = Object.freeze({
  completedLessons: Object.freeze([] as string[]),
  positions: Object.freeze({}),
  lastVisited: null,
});

export function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

export function isLessonComplete(
  progress: LearnerProgress,
  courseSlug: string,
  lessonSlug: string,
): boolean {
  return progress.completedLessons.includes(lessonKey(courseSlug, lessonSlug));
}

export interface CourseCompletion {
  completed: number;
  total: number;
  percent: number;
}

export function getCourseCompletion(
  progress: LearnerProgress,
  course: CourseRef,
): CourseCompletion {
  const total = course.lessons.length;
  const completed = course.lessons.filter((lesson) =>
    isLessonComplete(progress, course.slug, lesson.slug),
  ).length;

  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

type NextStepKind = "start" | "continue" | "review";

export interface NextStep<L extends { slug: string }> {
  kind: NextStepKind;
  lesson: L;
}

/** Decides which lesson a learner should open when they enter a course. */
export function getNextStep<L extends { slug: string }>(
  progress: LearnerProgress,
  course: CourseRef<L>,
): NextStep<L> | undefined {
  const first = course.lessons[0];
  if (!first) return undefined;

  const { completed, total } = getCourseCompletion(progress, course);
  if (completed === total) return { kind: "review", lesson: first };

  const visited = progress.lastVisited;
  const lastLesson =
    visited?.courseSlug === course.slug
      ? course.lessons.find(
          (lesson) =>
            lesson.slug === visited.lessonSlug &&
            !isLessonComplete(progress, course.slug, lesson.slug),
        )
      : undefined;
  const firstIncomplete = course.lessons.find(
    (lesson) => !isLessonComplete(progress, course.slug, lesson.slug),
  );
  const started =
    completed > 0 ||
    visited?.courseSlug === course.slug ||
    Object.keys(progress.positions).some((key) => key.startsWith(`${course.slug}/`));

  return {
    kind: started ? "continue" : "start",
    lesson: lastLesson ?? firstIncomplete ?? first,
  };
}

export interface ResumeTarget<C extends CourseRef> {
  course: C;
  lesson: C["lessons"][number];
}

export function getResumeTarget<C extends CourseRef>(
  progress: LearnerProgress,
  courses: readonly C[],
): ResumeTarget<C> | undefined {
  const visited = progress.lastVisited;
  if (!visited) return undefined;

  const course = courses.find((candidate) => candidate.slug === visited.courseSlug);
  const lesson = course?.lessons.find((candidate) => candidate.slug === visited.lessonSlug);
  return course && lesson ? { course, lesson } : undefined;
}
