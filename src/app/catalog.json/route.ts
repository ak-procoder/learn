import { courseRepository } from "@/lib/courses";

export const dynamic = "force-static";

/** Course and lesson metadata (no lesson bodies), consumed by the in-browser agent tools. */
export async function GET() {
  return Response.json(await courseRepository.getCourses());
}
