import { notFound, redirect } from "next/navigation";

import { courseRepository } from "@/lib/courses/content-repository";

interface LegacyCoursePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.map((course) => ({ id: course.slug }));
}

export default async function LegacyCoursePage({ params }: LegacyCoursePageProps) {
  const { id } = await params;
  const course = await courseRepository.getCourse(id);
  if (!course) notFound();
  redirect(`/courses/${course.slug}`);
}
