"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

interface ShikiCodeBlockProps {
  code: string;
  language: string;
  focusLines?: string;
}

export function ShikiCodeBlock({
  code,
  language,
  focusLines,
}: ShikiCodeBlockProps) {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);
  const [highlightError, setHighlightError] = useState("");

  useEffect(() => {
    let active = true;

    import("shiki/bundle/web")
      .then(async ({ codeToHtml }) => {
        const rendered = await codeToHtml(code, {
          lang: language,
          theme: "github-dark",
        });
        if (active) setHtml(applyFocus(rendered, focusLines));
      })
      .catch((error: unknown) => {
        if (active) {
          setHighlightError(
            error instanceof Error ? error.message : "Syntax highlighting failed.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [code, focusLines, language]);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-block">
      <div className="code-block__header">
        <span>{language}</span>
        <button type="button" onClick={copy} aria-label="Copy code">
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>
      {html ? (
        <div
          className="code-block__content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="code-block__fallback">
          <code>{code}</code>
        </pre>
      )}
      {highlightError && (
        <span className="code-block__warning" role="status">
          Plain-text fallback: {highlightError}
        </span>
      )}
    </div>
  );
}

function applyFocus(html: string, focusLines?: string): string {
  if (!focusLines) return html;
  const focused = new Set(parseLineNumbers(focusLines));
  let line = 0;

  return html.replace(/<span class="line">/g, () => {
    line += 1;
    return `<span class="line${focused.has(line) ? "" : " is-muted"}">`;
  });
}

function parseLineNumbers(value: string): number[] {
  return value.split(",").flatMap((part) => {
    const [start, end] = part
      .trim()
      .split("-")
      .map((number) => Number.parseInt(number, 10));
    if (!start || Number.isNaN(start)) return [];
    const last = end && !Number.isNaN(end) ? end : start;
    return Array.from({ length: Math.max(last - start + 1, 0) }, (_, index) => start + index);
  });
}
