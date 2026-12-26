import type { Course } from "@/lib/courses/types";
import { getTotalMinutes } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site";

/** Describes the homepage's course list so an agent can read it without parsing HTML. */
export function HomeStructuredData({ courses }: { courses: readonly Course[] }) {
  const organization = { "@id": `${siteConfig.url}/#organization` };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#courses`,
        name: "Courses",
        numberOfItems: courses.length,
        itemListElement: courses.map((course, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": absoluteUrl(routes.course(course.slug)) },
        })),
      },
      ...courses.map((course) => ({
        "@type": "Course",
        "@id": absoluteUrl(routes.course(course.slug)),
        url: absoluteUrl(routes.course(course.slug)),
        name: course.manifest.title,
        description: course.manifest.description,
        provider: organization,
        isAccessibleForFree: true,
        inLanguage: "en",
        timeRequired: `PT${getTotalMinutes(course)}M`,
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so course text can never close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
