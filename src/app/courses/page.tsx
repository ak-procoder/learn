import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { CourseCatalog } from "@/features/catalog/course-catalog";
import { courseRepository } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Course Catalog",
  description: "Browse open technical courses available in Reading Mode and animated Slide View.",
  alternates: { canonical: "/courses/" },
};

export default async function CoursesPage() {
  const courses = await courseRepository.getCourses();

  return (
    <Container size="wide" className="py-12 sm:py-16">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-balance">Courses</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Pick a topic and learn it one lesson at a time. Every course works as an article or as a
          slide deck.
        </p>
      </header>
      <div className="mt-10">
        <h2 className="sr-only">Available courses</h2>
        <CourseCatalog courses={courses} />
      </div>
    </Container>
  );
}
