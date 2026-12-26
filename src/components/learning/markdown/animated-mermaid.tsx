"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useState } from "react";

interface AnimatedMermaidProps {
  source: string;
}

export function AnimatedMermaid({ source }: AnimatedMermaidProps) {
  const id = useId().replaceAll(":", "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        themeVariables: {
          primaryColor: "#e9eef4",
          primaryTextColor: "#17212b",
          lineColor: "#52606d",
          secondaryColor: "#f6f8fa",
          tertiaryColor: "#ffffff",
        },
      });

      try {
        const result = await mermaid.render(`mermaid-${id}`, source);
        if (active) setSvg(result.svg);
      } catch (renderError) {
        if (active) {
          setError(
            renderError instanceof Error ? renderError.message : "Diagram could not be rendered.",
          );
        }
      }
    });

    return () => {
      active = false;
    };
  }, [id, source]);

  if (error) {
    return (
      <div className="mermaid-error">
        <strong>Diagram unavailable</strong>
        <pre>{source}</pre>
      </div>
    );
  }

  return (
    <motion.div
      className="mermaid-diagram"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {svg ? (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <div className="mermaid-loading" aria-label="Rendering diagram">
          Rendering diagram…
        </div>
      )}
    </motion.div>
  );
}
