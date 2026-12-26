"use client";

import { Send } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

import type { TutorService, TutorSlideContext } from "./tutor-service";

interface TutorPanelProps {
  slide: TutorSlideContext;
  service: TutorService;
}

export function TutorPanel({ slide, service }: TutorPanelProps) {
  const insight = useMemo(() => service.getInsight(slide), [service, slide]);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [pending, setPending] = useState(false);

  const ask = async (text: string) => {
    setPending(true);
    try {
      setReply(await service.ask(slide, text));
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="space-y-5 p-5">
      <p className="text-sm text-muted-foreground">
        Working from the slide “{slide.title}”. This assistant runs offline in your browser.
      </p>

      <section className="rounded-xl bg-accent-soft p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-accent-text">Key takeaway</h3>
        <p className="mt-1.5 text-sm leading-relaxed">{insight.takeaway}</p>
      </section>

      {insight.notes.length > 0 && (
        <section>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Study notes</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm marker:text-muted-foreground">
            {insight.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <form
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (question.trim()) void ask(question);
        }}
      >
        <label htmlFor="tutor-question" className="text-sm font-medium">
          Ask about this slide
        </label>
        <textarea
          id="tutor-question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          rows={3}
          placeholder="Why does this matter?"
          className="w-full resize-none rounded-xl border bg-background p-3 text-sm placeholder:text-muted-foreground"
        />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={pending || !question.trim()}>
            <Send aria-hidden="true" />
            Ask
          </Button>
          <Button variant="outline" onClick={() => setReply(service.quickCheck(slide))}>
            Quick check
          </Button>
        </div>
      </form>

      <div aria-live="polite">
        {reply && <p className="rounded-xl border bg-surface p-4 text-sm leading-relaxed">{reply}</p>}
      </div>
    </div>
  );
}
