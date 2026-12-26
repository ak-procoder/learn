import { ArrowRight } from "lucide-react";

import { GithubMark } from "@/components/layout/github-mark";
import { Badge } from "@/components/ui/badge";
import { ButtonLink, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CourseCard } from "@/features/catalog/course-card";
import { HowItWorks } from "@/features/catalog/how-it-works";
import { ContinueLearning } from "@/features/progress/continue-learning";
import { courseRepository } from "@/lib/courses";
import { getTotalMinutes } from "@/lib/courses/selectors";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

export default async function HomePage() {
  const courses = await courseRepository.getCourses();
  const lessonCount = courses.reduce((total, course) => total + course.lessons.length, 0);
  const hours = Math.round(courses.reduce((total, course) => total + getTotalMinutes(course), 0) / 60);

  const stats = [
    { label: "Courses", value: courses.length },
    { label: "Lessons", value: lessonCount },
    { label: "Hours of material", value: hours },
  ];

  return (
    <>
      <section className="border-b">
        <Container size="wide" className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <Badge tone="accent">Free and open source</Badge>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Learn technical skills one focused lesson at a time.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Short, structured lessons you can read at your own pace or present as slides. Your
              progress is saved on this device.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={routes.courses} size="lg">
                Browse courses
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="outline" size="lg">
                How it works
              </ButtonLink>
            </div>
            <div className="mt-10 max-w-xl empty:hidden">
              <ContinueLearning courses={courses} />
            </div>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t pt-8">
            {stats.map(({ label, value }) => (
              <div key={label}>
                <dd className="text-3xl font-semibold tracking-tight tabular-nums">{value}</dd>
                <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container size="wide" className="space-y-24 pt-16">
        <section aria-labelledby="courses-heading">
          <div className="flex items-end justify-between gap-4">
            <h2 id="courses-heading" className="text-2xl font-semibold tracking-tight">
              Start learning
            </h2>
            <ButtonLink href={routes.courses} variant="ghost" size="sm">
              View all
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.slug} className="flex">
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        </section>

        <HowItWorks />

        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-surface p-6 sm:flex-row sm:p-8 sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Built in the open</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Every lesson is a Markdown file in a public repository. Fix a typo, improve an
              explanation, or add a whole course.
            </p>
          </div>
          <a
            href={siteConfig.repository}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg", className: "max-w-full" })}
          >
            <GithubMark />
            Contribute on GitHub
          </a>
        </section>
      </Container>
    </>
  );
}
