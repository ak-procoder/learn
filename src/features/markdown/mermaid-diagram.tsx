"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";

interface MermaidDiagramProps {
  source: string;
}

type RenderState = { status: "loading" } | { status: "ready"; svg: string } | { status: "error" };

export function MermaidDiagram({ source }: MermaidDiagramProps) {
  const id = useId().replace(/:/g, "");
  const { resolvedTheme } = useTheme();
  const [state, setState] = useState<RenderState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: resolvedTheme === "dark" ? "dark" : "neutral",
          fontFamily: "inherit",
        });
        const { svg } = await mermaid.render(`mermaid-${id}`, source);
        if (!cancelled) setState({ status: "ready", svg });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id, source, resolvedTheme]);

  return (
    <figure className="mermaid-diagram not-prose my-6 rounded-xl border bg-surface p-4">
      {state.status === "ready" && (
        <div
          role="img"
          aria-label="Diagram. Expand the source below for a text version."
          className="animate-fade-in overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: state.svg }}
        />
      )}
      {state.status === "loading" && (
        <div aria-busy="true" className="h-32 animate-pulse rounded-lg bg-muted" />
      )}
      {state.status === "error" && (
        <p className="text-sm text-muted-foreground">
          This diagram could not be drawn. Its source is shown below.
        </p>
      )}
      <details className="mt-3 text-sm" open={state.status === "error"}>
        <summary className="cursor-pointer text-muted-foreground">Diagram source</summary>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-code p-3 font-mono text-xs">
          <code>{source}</code>
        </pre>
      </details>
    </figure>
  );
}
