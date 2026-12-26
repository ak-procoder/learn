"use client";

import { Sparkles, X } from "lucide-react";
import { useState } from "react";

import type { LessonSlide } from "@/lib/courses/types";

interface AiTutorDrawerProps {
  slide: LessonSlide;
  open: boolean;
  onClose: () => void;
}

export function AiTutorDrawer({ slide, open, onClose }: AiTutorDrawerProps) {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const ask = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await fetch("/api/ai-enhance/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          markdown: slide.markdown,
          question:
            question.trim() ||
            `Create a quick check for ${slide.title}.`,
        }),
      });
      const payload = (await result.json()) as {
        answer?: string;
        slides?: Array<{ takeaway: string }>;
        error?: string;
      };

      if (!result.ok || payload.error) {
        throw new Error(payload.error || "The tutor request failed.");
      }

      setResponse(
        payload.answer ||
          payload.slides?.[0]?.takeaway ||
          "Review the slide and identify its main idea.",
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The tutor is unavailable.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="ai-tutor" aria-label="AI Tutor">
      <header>
        <div>
          <span className="eyebrow">AI Tutor preview</span>
          <h2>
            <Sparkles size={18} aria-hidden="true" />
            Ask about this slide
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close AI Tutor">
          <X size={18} />
        </button>
      </header>

      <div className="ai-tutor__context">
        <span>Current slide</span>
        <strong>{slide.title}</strong>
        <p>{slide.markdown.slice(0, 260)}…</p>
      </div>

      <label>
        Your question
        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="How does this work in practice?"
          rows={5}
        />
      </label>

      <button
        type="button"
        className="primary-button"
        onClick={() => void ask()}
        disabled={loading}
      >
        {loading ? "Preparing response…" : question.trim() ? "Ask tutor" : "Generate a quick check"}
      </button>

      {response && <p className="ai-tutor__response">{response}</p>}
      {error && <p className="ai-tutor__response ai-tutor__response--error">{error}</p>}
      <small>
        This provider-neutral endpoint is ready to connect to a model without exposing credentials to the client.
      </small>
    </aside>
  );
}
