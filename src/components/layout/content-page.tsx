import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

interface ContentPageProps {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

/** Shared frame for long-form static pages (about, contact, terms). */
export function ContentPage({ eyebrow, title, intro, children }: ContentPageProps) {
  return (
    <Container size="narrow" className="py-14 sm:py-20">
      <header>
        <p className="text-sm font-medium text-accent-text">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      </header>
      <div className="prose prose-learn mt-10 max-w-none">{children}</div>
    </Container>
  );
}
