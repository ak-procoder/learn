"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Expand,
  Grid2X2,
  Minimize,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useLearnerProgress } from "@/hooks/use-learner-progress";
import type { Lesson } from "@/lib/courses/types";
import { lessonKey } from "@/lib/progress/progress-repository";

import { AiTutorDrawer } from "./ai-tutor-drawer";
import { MarkdownRenderer } from "./markdown/markdown-renderer";
import { slideMotionPresets } from "./motion-presets";

interface SlideViewerProps {
  lesson: Lesson;
}

export function SlideViewer({ lesson }: SlideViewerProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const { progress, savePosition } = useLearnerProgress();
  const persistedIndex =
    progress.positions[lessonKey(lesson.courseSlug, lesson.slug)] ?? 0;
  const [index, setIndex] = useState(() =>
    Math.min(persistedIndex, Math.max(lesson.slides.length - 1, 0)),
  );
  const [overview, setOverview] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = lesson.slides[index];

  const goTo = useCallback(
    (next: number) => {
      const nextIndex = Math.min(Math.max(next, 0), lesson.slides.length - 1);
      setIndex(nextIndex);
      savePosition(lesson.courseSlug, lesson.slug, nextIndex);
    },
    [lesson.courseSlug, lesson.slug, lesson.slides.length, savePosition],
  );

  const toggleFullscreen = useCallback(async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await shellRef.current?.requestFullscreen();
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches("input, textarea, select")) return;

      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key.toLowerCase() === "g") {
        setOverview((current) => !current);
      } else if (event.key.toLowerCase() === "f") {
        void toggleFullscreen();
      } else if (event.key === "Escape") {
        if (overview) setOverview(false);
        else if (tutorOpen) setTutorOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index, overview, toggleFullscreen, tutorOpen]);

  if (!slide) return <div className="empty-state">No slides are available.</div>;

  const slideProgress = ((index + 1) / lesson.slides.length) * 100;
  const preset = slideMotionPresets[slide.type];

  return (
    <div className="slide-viewer" ref={shellRef}>
      <header className="slide-viewer__toolbar">
        <div className="slide-viewer__title">
          <span>{lesson.title}</span>
          <strong>
            {index + 1} / {lesson.slides.length}
          </strong>
        </div>
        <div className="slide-viewer__controls">
          <button type="button" onClick={() => setOverview(true)} aria-label="Slide overview">
            <Grid2X2 size={18} />
          </button>
          <button type="button" onClick={() => setTutorOpen(true)} aria-label="Open AI Tutor">
            <Bot size={18} />
          </button>
          <button type="button" onClick={() => void toggleFullscreen()} aria-label="Fullscreen">
            {fullscreen ? <Minimize size={18} /> : <Expand size={18} />}
          </button>
        </div>
      </header>

      <div className="slide-viewer__progress" aria-hidden="true">
        <motion.span animate={{ width: `${slideProgress}%` }} />
      </div>

      <div className="slide-stage">
        <AnimatePresence mode="wait">
          <motion.article
            key={slide.id}
            className={`slide slide--${slide.type}`}
            initial={preset.initial}
            animate={preset.animate}
            exit={preset.exit}
            transition={{ duration: 0.28, ease: "easeOut" }}
            data-slide-type={slide.type}
          >
            <div className="slide__label">{slide.type.replace("-", " ")}</div>
            <MarkdownRenderer markdown={slide.markdown} slide />
          </motion.article>
        </AnimatePresence>
      </div>

      <footer className="slide-navigation">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          <ArrowLeft size={18} />
        </button>
        <span>
          {index === lesson.slides.length - 1 ? "End of lesson" : "Use arrow keys to navigate"}
        </span>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === lesson.slides.length - 1}
          aria-label="Next slide"
        >
          <ArrowRight size={18} />
        </button>
      </footer>

      {overview && (
        <div className="slide-overview" role="dialog" aria-modal="true">
          <header>
            <div>
              <span className="eyebrow">Slide overview</span>
              <h2>{lesson.title}</h2>
            </div>
            <button type="button" onClick={() => setOverview(false)} aria-label="Close overview">
              <X size={18} />
            </button>
          </header>
          <div className="slide-overview__grid">
            {lesson.slides.map((item, slideIndex) => (
              <button
                type="button"
                key={item.id}
                className={slideIndex === index ? "is-active" : ""}
                onClick={() => {
                  goTo(slideIndex);
                  setOverview(false);
                }}
              >
                <span>{slideIndex + 1}</span>
                <strong>{item.title}</strong>
                <small>{item.type.replace("-", " ")}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      <AiTutorDrawer
        slide={slide}
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
      />
    </div>
  );
}
