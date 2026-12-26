import { courseRepository } from "@/lib/courses/content-repository";
import CoursePage, { generateMetadata as generateCourseMetadata } from "../courses/[course]/page";

interface LegacyCoursePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.map((course) => ({ id: course.slug }));
}

export async function generateMetadata({ params }: LegacyCoursePageProps) {
  return generateCourseMetadata({
    params: params.then(({ id }) => ({ course: id })),
  });
}

export default function LegacyCoursePage({ params }: LegacyCoursePageProps) {
  return CoursePage({
    params: params.then(({ id }) => ({ course: id })),
  });
}
