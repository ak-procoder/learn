import type { Course, Lesson } from "@/lib/courses/types";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface CourseStructuredDataProps {
  course: Course;
  lesson?: Lesson;
}

export function CourseStructuredData({
  course,
  lesson,
}: CourseStructuredDataProps) {
  const courseUrl = absoluteUrl(`/courses/${course.slug}/`);
  const data = lesson
    ? {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "@id": absoluteUrl(`/courses/${course.slug}/${lesson.slug}/`),
        name: lesson.title,
        description: lesson.summary,
        timeRequired: `PT${lesson.duration}M`,
        inLanguage: "en",
        isPartOf: {
          "@type": "Course",
          "@id": courseUrl,
          name: course.manifest.title,
        },
        provider: { "@id": `${siteConfig.url}/#organization` },
      }
    : {
        "@context": "https://schema.org",
        "@type": "Course",
        "@id": courseUrl,
        name: course.manifest.title,
        description: course.manifest.description,
        provider: { "@id": `${siteConfig.url}/#organization` },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: `PT${course.lessons.reduce(
            (total, item) => total + item.duration,
            0,
          )}M`,
        },
        hasPart: course.lessons.map((item) => ({
          "@type": "LearningResource",
          name: item.title,
          url: absoluteUrl(`/courses/${course.slug}/${item.slug}/`),
        })),
      };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
