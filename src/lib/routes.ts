export const routes = {
  home: "/",
  courses: "/courses/",
  about: "/about/",
  blogs: "/blogs/",
  contact: "/contact/",
  terms: "/terms/",
  blogPost: (slug: string) => `/blogs/${slug}/`,
  course: (courseSlug: string) => `/courses/${courseSlug}/`,
  lesson: (courseSlug: string, lessonSlug: string) =>
    `/courses/${courseSlug}/${lessonSlug}/`,
  slides: (courseSlug: string, lessonSlug: string) =>
    `/courses/${courseSlug}/${lessonSlug}/slides/`,
} as const;
