import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/container";
import { courseRepository } from "@/lib/courses";
import { routes } from "@/lib/routes";

interface LegacyRouteProps {
  params: Promise<{ id: string }>;
}

/**
 * Early versions served courses from /<course>/. Static hosting cannot issue server
 * redirects, so these pages forward visitors with a meta refresh and a visible link.
 */
export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.map((course) => ({ id: course.slug }));
}

export async function generateMetadata({ params }: LegacyRouteProps): Promise<Metadata> {
  const { id } = await params;
  return { alternates: { canonical: routes.course(id) }, robots: { index: false, follow: true } };
}

export default async function LegacyCourseRoute({ params }: LegacyRouteProps) {
  const { id } = await params;
  const course = await courseRepository.getCourse(id);
  if (!course) notFound();

  const target = routes.course(course.slug);

  return (
    <Container size="narrow" className="py-24 text-center">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="text-muted-foreground">
        This course has moved to{" "}
        <Link href={target} className="font-medium text-accent-text underline underline-offset-4">
          {course.manifest.title}
        </Link>
        .
      </p>
    </Container>
  );
}
