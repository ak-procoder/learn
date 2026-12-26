import type { Element, ElementContent } from "hast";
import { bundledLanguages, codeToHtml } from "shiki";

import { CopyButton } from "./copy-button";
import { createFocusTransformer, parseLineRanges } from "./line-focus";
import { MermaidDiagram } from "./mermaid-diagram";

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

/** Server component: highlights at build time so no highlighter ships to the browser. */
export async function CodeBlock({ node }: { node?: Element }) {
  const code = node?.children.find(
    (child): child is Element => child.type === "element" && child.tagName === "code",
  );
  if (!code) return null;

  const className = code.properties.className;
  const language =
    (Array.isArray(className) ? className : [])
      .map(String)
      .find((value) => value.startsWith("language-"))
      ?.slice("language-".length) ?? "text";
  const source = code.children.map(textOf).join("").replace(/\n$/, "");

  if (language === "mermaid") return <MermaidDiagram source={source} />;

  const meta = (code.data as { meta?: string } | undefined)?.meta;
  const focused = parseLineRanges(meta);
  const html = await codeToHtml(source, {
    lang: language in bundledLanguages ? language : "text",
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
    transformers: focused.size > 0 ? [createFocusTransformer(focused)] : [],
  });

  return (
    <figure className="code-block not-prose my-6 overflow-hidden rounded-xl border bg-code font-mono">
      <figcaption className="flex items-center justify-between border-b bg-muted/50 py-1 pr-2 pl-4 text-xs text-muted-foreground">
        <span>{language}</span>
        <CopyButton text={source} />
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
