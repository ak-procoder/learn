import { renderHomeMarkdown } from "@/lib/catalog-markdown";
import { courseRepository } from "@/lib/courses";

export const dynamic = "force-static";

export async function GET() {
  return new Response(renderHomeMarkdown(await courseRepository.getCourses()), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
