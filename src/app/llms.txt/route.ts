import { courseRepository } from "@/lib/courses/content-repository";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const courses = await courseRepository.getCourses();
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Primary resources",
    "",
    `- Home: ${siteConfig.url}/`,
    `- Course catalog: ${siteConfig.url}/courses/`,
    `- Full Markdown index: ${siteConfig.url}/llms-full.txt`,
    `- Sitemap: ${siteConfig.url}/sitemap.xml`,
    `- Repository: ${siteConfig.repository}`,
    "",
    "## Courses",
    "",
    ...courses.map(
      (course) =>
        `- [${course.manifest.title}](${siteConfig.url}/courses/${course.slug}/): ${course.manifest.description}`,
    ),
    "",
    "## Content usage",
    "",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Contact: info@procoder.work",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
