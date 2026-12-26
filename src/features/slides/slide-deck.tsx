"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { Dialog } from "@/components/ui/dialog";
import { useProgress, useProgressActions } from "@/features/progress/use-progress";
import { localTutorService } from "@/features/tutor/local-tutor-service";
import { TutorPanel } from "@/features/tutor/tutor-panel";
import type { TutorService } from "@/features/tutor/tutor-service";
import { useFullscreen } from "@/hooks/use-fullscreen";
import { useHotkeys } from "@/hooks/use-hotkeys";
import { useSwipe } from "@/hooks/use-swipe";
import { isLessonComplete } from "@/lib/progress/progress";
import { routes } from "@/lib/routes";

import { DeckFooter } from "./deck-footer";
import { DeckToolbar } from "./deck-toolbar";
import { ShortcutsDialog } from "./shortcuts-dialog";
import { SlideOverview } from "./slide-overview";
import { SlideStage } from "./slide-stage";
import type { DeckSlide, NextLessonLink } from "./slide-types";
import { useSlideIndex } from "./use-slide-index";

type Panel = "overview" | "tutor" | "shortcuts";

interface SlideDeckProps {
  courseSlug: string;
  lessonSlug: string;
  lessonTitle: string;
  slides: DeckSlide[];
  nextLesson?: NextLessonLink;
  tutor?: TutorService;
}

/** Wires the deck's single-purpose parts together; owns no presentation of its own. */
export function SlideDeck({
  courseSlug,
  lessonSlug,
  lessonTitle,
  slides,
  nextLesson,
  tutor = localTutorService,
}: SlideDeckProps) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [panel, setPanel] = useState<Panel | null>(null);
  const closePanel = useCallback(() => setPanel(null), []);

  const { index, direction, goTo, next, previous, isFirst, isLast } = useSlideIndex({
    total: slides.length,
    courseSlug,
    lessonSlug,
  });
  const fullscreen = useFullscreen(root);
  const swipe = useSwipe({ onSwipeLeft: next, onSwipeRight: previous });
  const complete = isLessonComplete(useProgress(), courseSlug, lessonSlug);
  const { toggleLesson } = useProgressActions();

  const togglePanel = (target: Panel) => setPanel((current) => (current === target ? null : target));

  useHotkeys(
    {
      arrowright: next,
      " ": next,
      arrowleft: previous,
      home: () => goTo(0),
      end: () => goTo(slides.length - 1),
      g: () => togglePanel("overview"),
      t: () => togglePanel("tutor"),
      f: () => void fullscreen.toggle(),
      "?": () => togglePanel("shortcuts"),
    },
    panel === null,
  );

  const finish = () => {
    if (!complete) toggleLesson(courseSlug, lessonSlug);
    router.push(nextLesson?.href ?? routes.course(courseSlug));
  };

  const slide = slides[index];
  if (!slide) return null;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div ref={root} className="flex min-h-[32rem] flex-1 flex-col bg-background">
          <DeckToolbar
            lessonTitle={lessonTitle}
            slideTitle={slide.title}
            fullscreen={fullscreen.active}
            onOverview={() => setPanel("overview")}
            onTutor={() => setPanel("tutor")}
            onFullscreen={() => void fullscreen.toggle()}
            onShortcuts={() => setPanel("shortcuts")}
          />

          <SlideStage slide={slide} index={index} total={slides.length} direction={direction} {...swipe} />

          <DeckFooter
            index={index}
            total={slides.length}
            isFirst={isFirst}
            isLast={isLast}
            finishLabel={nextLesson ? "Complete and continue" : "Complete lesson"}
            onPrevious={previous}
            onNext={next}
            onFinish={finish}
          />

          <p role="status" className="sr-only">
            Slide {index + 1} of {slides.length}: {slide.title}
          </p>

          <SlideOverview
            open={panel === "overview"}
            slides={slides}
            activeIndex={index}
            onSelect={goTo}
            onClose={closePanel}
          />
          <Dialog open={panel === "tutor"} onClose={closePanel} title="Study assistant" placement="right">
            <TutorPanel key={slide.id} slide={slide} service={tutor} />
          </Dialog>
          <ShortcutsDialog open={panel === "shortcuts"} onClose={closePanel} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
