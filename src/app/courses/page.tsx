import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Layers } from "lucide-react";

import { courseRepository } from "@/lib/courses/content-repository";

export const metadata: Metadata = {
  title: "Course Catalog",
  description:
    "Browse open technical courses available in Reading Mode and animated Slide View.",
  alternates: {
    canonical: "/courses/",
  },
};

export default async function CoursesPage() {
  const courses = await courseRepository.getCourses();

  return (
    <div className="catalog-page">
      <header className="page-hero">
        <span className="eyebrow">Course library</span>
        <h1>Learn one focused concept at a time.</h1>
        <p>
          Read at your pace or turn every lesson into a presentation-ready slide deck.
        </p>
      </header>

      <section className="course-catalog" aria-label="Available courses">
        {courses.map((course) => {
          const minutes = course.lessons.reduce(
            (total, lesson) => total + lesson.duration,
            0,
          );

          return (
            <Link
              className="catalog-card"
              href={`/courses/${course.slug}`}
              key={course.slug}
            >
              <div className="catalog-card__icon">
                <Layers size={22} aria-hidden="true" />
              </div>
              <div className="catalog-card__body">
                <span className="eyebrow">{course.lessons.length} lessons</span>
                <h2>{course.manifest.title}</h2>
                <p>{course.manifest.description}</p>
                <div className="catalog-card__meta">
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    {minutes} min
                  </span>
                  {course.manifest.prerequisites?.[0] && (
                    <span>{course.manifest.prerequisites[0]}</span>
                  )}
                </div>
              </div>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          );
        })}
      </section>
    </div>
  );
}
