import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import type { Fact } from "./about-content";

interface AboutSectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Editorial layout: the title sits in a left rail on wide screens and above the text on phones. */
export function AboutSection({ id, title, children, className }: AboutSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={cn("grid gap-6 border-b py-14 last:border-b-0 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16", className)}
    >
      <h2
        id={`${id}-heading`}
        className="text-lg font-semibold tracking-tight lg:sticky lg:top-24 lg:self-start"
      >
        {title}
      </h2>
      <div className="max-w-3xl">{children}</div>
    </section>
  );
}

export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <ul className="divide-y">
      {facts.map((fact) => (
        <li key={fact.title} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <div>
            <p className="font-medium">{fact.title}</p>
            {fact.detail && <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{fact.detail}</p>}
          </div>
          {fact.meta && <p className="shrink-0 text-sm text-muted-foreground sm:text-right">{fact.meta}</p>}
        </li>
      ))}
    </ul>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border bg-surface px-3.5 py-1.5 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
