import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Layers } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { courseRepository } from "@/lib/courses/content-repository";
import { CourseStructuredData } from "@/components/seo/course-structured-data";

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

export async function generateStaticParams() {
  const courses = await courseRepository.getCourses();
  return courses.map((course) => ({ course: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { course: courseSlug } = await params;
  const course = await courseRepository.getCourse(courseSlug);
  if (!course) return {};

  return {
    title: course.manifest.title,
    description: course.manifest.description,
    alternates: { canonical: `/courses/${course.slug}/` },
    openGraph: {
      type: "website",
      title: course.manifest.title,
      description: course.manifest.description,
      url: `/courses/${course.slug}/`,
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course: courseSlug } = await params;
  const course = await courseRepository.getCourse(courseSlug);
  if (!course) notFound();

  const firstLesson = course.lessons[0];
  const duration = course.lessons.reduce((total, lesson) => total + lesson.duration, 0);

  return (
    <main className="course-overview">
      <CourseStructuredData course={course} />
      <Link href="/courses" className="back-link">
        <ArrowLeft size={16} />
        All courses
      </Link>

      <section className="course-overview__hero">
        <div className="course-overview__icon">
          <Layers size={32} aria-hidden="true" />
        </div>
        <div>
          <span className="eyebrow">Course</span>
          <h1>{course.manifest.title}</h1>
          <p>{course.manifest.description}</p>
          <div className="course-overview__meta">
            <span>
              <Clock size={15} aria-hidden="true" />
              {duration} minutes
            </span>
            <span>{course.lessons.length} lessons</span>
          </div>
          {firstLesson && (
            <Link
              href={`/courses/${course.slug}/${firstLesson.slug}`}
              className="primary-link"
            >
              Start learning
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {course.manifest.prerequisites && (
        <section className="course-overview__prerequisites">
          <h2>Before you begin</h2>
          <ul>
            {course.manifest.prerequisites.map((prerequisite) => (
              <li key={prerequisite}>{prerequisite}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="course-outline">
        <div className="section-heading">
          <span className="eyebrow">Course outline</span>
          <h2>{course.lessons.length} focused lessons</h2>
        </div>
        <ol>
          {course.lessons.map((lesson) => (
            <li key={lesson.slug}>
              <Link href={`/courses/${course.slug}/${lesson.slug}`}>
                <span>{String(lesson.order).padStart(2, "0")}</span>
                <div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.summary}</p>
                </div>
                <small>{lesson.duration} min</small>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
