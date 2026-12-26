export const routes = {
  home: "/",
  courses: "/courses/",
  about: "/about/",
  contact: "/contact/",
  terms: "/terms/",
  course: (courseSlug: string) => `/courses/${courseSlug}/`,
  lesson: (courseSlug: string, lessonSlug: string) =>
    `/courses/${courseSlug}/${lessonSlug}/`,
  slides: (courseSlug: string, lessonSlug: string) =>
    `/courses/${courseSlug}/${lessonSlug}/slides/`,
} as const;
