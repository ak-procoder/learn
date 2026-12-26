import Link from "next/link";
import { ArrowRight, BookOpen, Braces, Github, MonitorPlay } from "lucide-react";

import { ContinueLearning } from "@/components/home/continue-learning";
import { courseRepository } from "@/lib/courses/content-repository";

export default async function HomePage() {
  const courses = await courseRepository.getCourses();
  const featured = courses.slice(0, 3);
  const lessonCount = courses.reduce(
    (total, course) => total + course.lessons.length,
    0,
  );

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <span className="eyebrow">Open technical learning</span>
          <h1>
            Read with focus.
            <br />
            Present with confidence.
          </h1>
          <p>
            Structured technical courses built from open Markdown. Switch instantly
            between an accessible reading experience and a polished slide deck.
          </p>
          <div className="home-hero__actions">
            <Link className="primary-link" href="/courses">
              Explore courses
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              className="secondary-link"
              href="https://github.com/ak-procoder/learn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              View the source
            </a>
          </div>
        </div>

        <div className="home-hero__visual" aria-label="Reading and slide view preview">
          <div className="preview-window">
            <div className="preview-window__bar">
              <span />
              <span />
              <span />
            </div>
            <div className="preview-window__content">
              <small>Lesson 02</small>
              <strong>Server and client boundaries</strong>
              <div className="preview-line preview-line--wide" />
              <div className="preview-line" />
              <div className="preview-code">
                <span>Server → serialized props → Client</span>
              </div>
              <div className="preview-line preview-line--short" />
            </div>
          </div>
          <div className="preview-badge preview-badge--reading">
            <BookOpen size={16} />
            Reading
          </div>
          <div className="preview-badge preview-badge--slides">
            <MonitorPlay size={16} />
            Slides
          </div>
        </div>
      </section>

      <div className="home-page__inner">
        <ContinueLearning courses={courses} />

        <section className="home-stats" aria-label="Learning library statistics">
          <div>
            <strong>{courses.length}</strong>
            <span>Open courses</span>
          </div>
          <div>
            <strong>{lessonCount}</strong>
            <span>Focused lessons</span>
          </div>
          <div>
            <strong>2</strong>
            <span>Seamless learning modes</span>
          </div>
        </section>

        <section className="featured-courses">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">Start here</span>
              <h2>Featured courses</h2>
            </div>
            <Link href="/courses">
              Browse all <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="featured-course-grid">
            {featured.map((course) => (
              <Link
                className="featured-course"
                href={`/courses/${course.slug}`}
                key={course.slug}
              >
                <Braces size={20} aria-hidden="true" />
                <span className="eyebrow">{course.lessons.length} lessons</span>
                <h3>{course.manifest.title}</h3>
                <p>{course.manifest.description}</p>
                <span className="featured-course__link">
                  View course <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-principles">
          <div>
            <span>01</span>
            <h2>Content-first</h2>
            <p>Lessons remain portable Markdown with no proprietary authoring format.</p>
          </div>
          <div>
            <span>02</span>
            <h2>One source, two modes</h2>
            <p>The same lesson becomes clean prose or a presenter-ready slide deck.</p>
          </div>
          <div>
            <span>03</span>
            <h2>Your progress stays local</h2>
            <p>Completion and slide position persist in your browser without an account.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
