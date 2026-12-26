import type { MetadataRoute } from "next";

import { courseRepository } from "@/lib/courses/content-repository";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await courseRepository.getCourses();
  const staticPages = ["/", "/courses/", "/about/", "/contact/", "/terms/", "/llms.txt"];

  return [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...courses.map((course) => ({
      url: absoluteUrl(`/courses/${course.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...courses.flatMap((course) =>
      course.lessons.map((lesson) => ({
        url: absoluteUrl(`/courses/${course.slug}/${lesson.slug}/`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ),
  ];
}
