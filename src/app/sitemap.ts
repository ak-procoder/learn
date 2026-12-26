import type { MetadataRoute } from "next";

import { blogRepository } from "@/lib/blogs";
import { courseRepository } from "@/lib/courses";
import { routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, posts] = await Promise.all([courseRepository.getCourses(), blogRepository.getPosts()]);
  const staticPages = ["/", "/courses/", routes.blogs, "/about/", "/contact/", "/terms/", "/llms.txt"];

  return [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.6,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(routes.blogPost(post.slug)),
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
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
