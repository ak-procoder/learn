import { MarkdownAsync, type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { cn } from "@/lib/utils";

import { CodeBlock } from "./code-block";

const components: Components = {
  pre: ({ node }) => <CodeBlock node={node} />,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  a: ({ href, children }) =>
    href?.startsWith("http") ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
};

const sizes = {
  reading: "prose-base lg:prose-lg",
  slide: "prose-lg xl:prose-xl",
} as const;

interface LessonMarkdownProps {
  markdown: string;
  size?: keyof typeof sizes;
  /** Adds heading ids so the table of contents can link to them. */
  anchorHeadings?: boolean;
  /** Reveals blocks one after another (slides only; CSS honours reduced motion). */
  reveal?: boolean;
  className?: string;
}

export function LessonMarkdown({
  markdown,
  size = "reading",
  anchorHeadings = false,
  reveal = false,
  className,
}: LessonMarkdownProps) {
  return (
    <div
      data-slide-content={reveal ? "" : undefined}
      className={cn("prose prose-learn max-w-none", sizes[size], className)}
    >
      <MarkdownAsync
        remarkPlugins={[remarkGfm]}
        rehypePlugins={anchorHeadings ? [rehypeSlug] : []}
        components={components}
      >
        {markdown}
      </MarkdownAsync>
    </div>
  );
}
