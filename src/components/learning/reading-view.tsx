import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";

import type { Lesson } from "@/lib/courses/types";
import { slugify } from "@/lib/markdown-to-slides";

import { MarkdownRenderer } from "./markdown/markdown-renderer";

interface ReadingViewProps {
  lesson: Lesson;
  previousLesson?: Lesson;
  nextLesson?: Lesson;
}

export function ReadingView({
  lesson,
  previousLesson,
  nextLesson,
}: ReadingViewProps) {
  return (
    <div className="reading-layout">
      <article className="reading-document">
        <header className="reading-document__intro">
          <p className="reading-document__summary">{lesson.summary}</p>
          <span className="reading-document__duration">
            <Clock size={14} aria-hidden="true" />
            {lesson.duration} min read
          </span>
        </header>

        <MarkdownRenderer markdown={lesson.markdown} />

        <nav className="lesson-pagination" aria-label="Lesson pagination">
          {previousLesson ? (
            <Link
              href={`/courses/${lesson.courseSlug}/${previousLesson.slug}`}
              className="lesson-pagination__item"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>
                <small>Previous</small>
                <strong>{previousLesson.title}</strong>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextLesson && (
            <Link
              href={`/courses/${lesson.courseSlug}/${nextLesson.slug}`}
              className="lesson-pagination__item lesson-pagination__item--next"
            >
              <span>
                <small>Next lesson</small>
                <strong>{nextLesson.title}</strong>
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </article>

      <aside className="table-of-contents" aria-label="Table of contents">
        <span className="eyebrow">On this page</span>
        <ol>
          {lesson.slides.map((slide) => (
            <li key={slide.id}>
              <a href={`#${slugify(slide.title)}`}>{slide.title}</a>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
