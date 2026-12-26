import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

import type { Highlight } from "./about-content";

interface AboutHeroProps {
  name: string;
  tagline: string;
  classOf: string;
  intro: readonly string[];
  highlights: Highlight[];
}

export function AboutHero({ name, tagline, classOf, intro, highlights }: AboutHeroProps) {
  return (
    <section className="border-b">
      <Container className="py-16 sm:py-24">
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-accent-text">About</p>
          <Badge>{classOf}</Badge>
        </div>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight text-balance sm:text-7xl">{name}</h1>
        <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{tagline}</p>

        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-8">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-14 grid gap-y-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {highlights.map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-2">
              {/* The term stays first in the DOM for screen readers; `order-first` puts the figure on top visually. */}
              <dt className="max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{label}</dt>
              <dd className="order-first text-4xl font-semibold tracking-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
