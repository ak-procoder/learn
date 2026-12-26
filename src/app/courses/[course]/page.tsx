import { Clock, ListChecks } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CourseIcon } from "@/features/catalog/course-icon";
import { CourseOutline } from "@/features/course/course-outline";
import { StartCourseButton } from "@/features/course/start-course-button";
import { CourseProgressMeter } from "@/features/progress/course-progress-meter";
import { CourseStructuredData } from "@/components/seo/course-structured-data";
import { courseRepository } from "@/lib/courses";
import { formatDuration, getTotalMinutes } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.map((course) => ({ course: course.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { course: slug } = await params;
  const course = await courseRepository.getCourse(slug);
  if (!course) return {};

  const { title, description } = course.manifest;
  return {
    title,
    description,
    alternates: { canonical: routes.course(slug) },
    openGraph: { type: "website", title, description, url: routes.course(slug) },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course: slug } = await params;
  const course = await courseRepository.getCourse(slug);
  if (!course) notFound();

  const { manifest, lessons } = course;
  const startRef = { slug, lessons: lessons.map(({ slug: lessonSlug, title }) => ({ slug: lessonSlug, title })) };

  return (
    <Container size="wide" className="py-10 lg:py-14">
      <CourseStructuredData course={course} />
      <Breadcrumb items={[{ label: "Courses", href: routes.courses }, { label: manifest.title }]} />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <span className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent-text">
            <CourseIcon name={manifest.icon} className="size-7" />
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {manifest.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {manifest.description}
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ListChecks className="size-4" aria-hidden="true" />
              {lessons.length} lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              {formatDuration(getTotalMinutes(course))}
            </span>
          </p>
          <div className="mt-8">
            <StartCourseButton course={startRef} />
          </div>
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border bg-surface p-5">
            <h2 className="text-sm font-semibold">Your progress</h2>
            <div className="mt-4">
              <CourseProgressMeter course={startRef} title={manifest.title} />
            </div>
          </section>
          {manifest.prerequisites && (
            <section className="rounded-2xl border bg-surface p-5">
              <h2 className="text-sm font-semibold">Before you start</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-border">
                {manifest.prerequisites.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <section aria-labelledby="lessons-heading" className="mt-16">
        <h2 id="lessons-heading" className="text-2xl font-semibold tracking-tight">
          Lessons
        </h2>
        <div className="mt-6">
          <CourseOutline course={course} />
        </div>
      </section>
    </Container>
  );
}
