import type { Course } from "@/lib/courses/types";
import { formatDuration, getTotalMinutes } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site";

const link = (label: string, path: string) => `[${label}](${absoluteUrl(path)})`;
const lessons = (count: number) => `${count} ${count === 1 ? "lesson" : "lessons"}`;

const courseLine = (course: Course) =>
  `- ${link(course.manifest.title, routes.course(course.slug))}: ${course.manifest.description} ` +
  `(${lessons(course.lessons.length)}, ${formatDuration(getTotalMinutes(course))})`;

const footer = [
  "## Machine-readable resources",
  "",
  `- ${link("llms.txt", "/llms.txt")}: short site summary and course list`,
  `- ${link("llms-full.txt", "/llms-full.txt")}: every lesson as Markdown`,
  `- ${link("Course data (JSON)", "/catalog.json")}: courses and lessons`,
  `- ${link("Sitemap", "/sitemap.xml")}`,
  "",
  "Content-Signal: search=yes, ai-input=yes, ai-train=no",
];

/** Markdown twin of the homepage, served to agents that send `Accept: text/markdown`. */
export function renderHomeMarkdown(courses: readonly Course[]): string {
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Short, structured lessons you can read at your own pace or present as slides. " +
      "Progress is saved in the learner's browser and no account is needed.",
    "",
    "## Courses",
    "",
    ...courses.map(courseLine),
    "",
    "## About this site",
    "",
    `- ${link("All courses", routes.courses)}`,
    `- ${link("Blog", routes.blogs)}`,
    `- ${link("About", routes.about)}`,
    `- ${link("Contact", routes.contact)}: ${siteConfig.email}`,
    `- ${link("Terms and content use", routes.terms)}`,
    "",
    ...footer,
    "",
  ].join("\n");
}

/** Markdown twin of the course catalog, including every lesson. */
export function renderCatalogMarkdown(courses: readonly Course[]): string {
  return [
    `# Courses | ${siteConfig.name}`,
    "",
    `> ${courses.length} free technical courses. Each lesson can be read as an article or presented as slides.`,
    "",
    ...courses.flatMap((course) => [
      `## ${course.manifest.title}`,
      "",
      course.manifest.description,
      "",
      `- Course page: ${link(course.manifest.title, routes.course(course.slug))}`,
      `- Length: ${lessons(course.lessons.length)}, ${formatDuration(getTotalMinutes(course))}`,
      ...(course.manifest.prerequisites?.length
        ? [`- Prerequisites: ${course.manifest.prerequisites.join("; ")}`]
        : []),
      "",
      ...course.lessons.map(
        (lesson) =>
          `- ${link(lesson.title, routes.lesson(course.slug, lesson.slug))}: ${lesson.summary} (${lesson.duration} min)`,
      ),
      "",
    ]),
    ...footer,
    "",
  ].join("\n");
}
