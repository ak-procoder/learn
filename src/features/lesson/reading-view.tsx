import { Clock } from "lucide-react";

import { Container } from "@/components/ui/container";
import { LessonMarkdown } from "@/features/markdown/lesson-markdown";
import type { Lesson } from "@/lib/courses";
import { extractHeadings, stripLeadingTitle } from "@/lib/headings";

import { LessonPager } from "./lesson-pager";
import { ReadingProgress } from "./reading-progress";
import { TableOfContents } from "./table-of-contents";

interface PagerLesson {
  slug: string;
  title: string;
}

interface ReadingViewProps {
  lesson: Lesson;
  position: { current: number; total: number };
  previous?: PagerLesson;
  next?: PagerLesson;
}

export function ReadingView({ lesson, position, previous, next }: ReadingViewProps) {
  const body = stripLeadingTitle(lesson.markdown);
  const headings = extractHeadings(body, { minLevel: 2, maxLevel: 2 });

  return (
    <Container size="wide" className="py-8 lg:py-12">
      <ReadingProgress />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 xl:grid-cols-[minmax(0,46rem)_15rem] xl:justify-center">
        <article>
          <header className="mb-10 border-b pb-8">
            <p className="text-sm font-medium text-accent-text">
              Lesson {position.current} of {position.total}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{lesson.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lesson.summary}</p>
            <p className="mt-5 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="size-4" aria-hidden="true" />
              {lesson.duration} min
            </p>
          </header>

          <LessonMarkdown markdown={body} anchorHeadings />

          <LessonPager
            courseSlug={lesson.courseSlug}
            lessonSlug={lesson.slug}
            previous={previous}
            next={next}
          />
        </article>

        <aside className="hidden xl:block">
          <TableOfContents headings={headings} />
        </aside>
      </div>
    </Container>
  );
}
