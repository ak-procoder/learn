"use client";

import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { AnimatedMermaid } from "./animated-mermaid";
import { ShikiCodeBlock } from "./shiki-code-block";

interface MarkdownRendererProps {
  markdown: string;
  slide?: boolean;
}

const components: Components = {
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, node }) => {
    const language = /language-([\w-]+)/.exec(className ?? "")?.[1] ?? "text";
    const source = String(children).replace(/\n$/, "");
    const focusLines =
      typeof node?.data?.meta === "string"
        ? node.data.meta.match(/\{([^}]+)\}/)?.[1]
        : undefined;

    if (language === "mermaid") return <AnimatedMermaid source={source} />;
    if (!className) return <code>{children}</code>;

    return (
      <ShikiCodeBlock
        code={source}
        language={language}
        focusLines={focusLines}
      />
    );
  },
};

export function MarkdownRenderer({ markdown, slide = false }: MarkdownRendererProps) {
  return (
    <div className={slide ? "prose prose--slide" : "prose"}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={components}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
