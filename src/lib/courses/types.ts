export type SlideType =
  | "concept"
  | "code-walkthrough"
  | "comparison"
  | "architecture"
  | "quiz";

export interface CourseManifest {
  title: string;
  description: string;
  order: number;
  icon: string;
  prerequisites?: string[];
}

export interface LessonFrontmatter {
  title: string;
  summary: string;
  duration: number;
  order: number;
  type?: SlideType;
}

export interface LessonSummary {
  slug: string;
  title: string;
  summary: string;
  duration: number;
  order: number;
}

export interface Course {
  slug: string;
  manifest: CourseManifest;
  lessons: LessonSummary[];
}

export interface Lesson extends LessonSummary {
  courseSlug: string;
  markdown: string;
  slides: LessonSlide[];
}

export interface LessonSlide {
  id: string;
  title: string;
  markdown: string;
  type: SlideType;
}

export interface CourseRepository {
  getCourses(): Promise<Course[]>;
  getCourse(courseSlug: string): Promise<Course | undefined>;
  getLesson(courseSlug: string, lessonSlug: string): Promise<Lesson | undefined>;
}
