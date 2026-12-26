import { courseRepository } from "@/lib/courses/content-repository";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const courses = await courseRepository.getCourses();
  const sections = [`# ${siteConfig.name}`, "", siteConfig.description, ""];

  for (const course of courses) {
    sections.push(`## ${course.manifest.title}`, "", course.manifest.description, "");
    for (const summary of course.lessons) {
      const lesson = await courseRepository.getLesson(course.slug, summary.slug);
      if (!lesson) continue;
      sections.push(
        `### ${lesson.title}`,
        "",
        `URL: ${siteConfig.url}/courses/${course.slug}/${lesson.slug}/`,
        "",
        lesson.markdown,
        "",
      );
    }
  }

  sections.push("## Content usage", "", "Content-Signal: search=yes, ai-input=yes, ai-train=no");

  return new Response(sections.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
