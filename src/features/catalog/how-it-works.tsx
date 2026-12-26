import { BookOpen, ChartNoAxesColumn, Presentation } from "lucide-react";
import type { ReactNode } from "react";

interface Step {
  icon: ReactNode;
  title: string;
  body: string;
}

const steps: Step[] = [
  {
    icon: <BookOpen className="size-5" aria-hidden="true" />,
    title: "Read at your pace",
    body: "Every lesson is a clean article with a table of contents, copyable code, and diagrams.",
  },
  {
    icon: <Presentation className="size-5" aria-hidden="true" />,
    title: "Switch to slides",
    body: "The same lesson becomes a slide deck with keyboard shortcuts, fullscreen, and an overview grid.",
  },
  {
    icon: <ChartNoAxesColumn className="size-5" aria-hidden="true" />,
    title: "Pick up where you stopped",
    body: "Completed lessons and your slide position are saved in your browser. No account needed.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="scroll-mt-24">
      <h2 id="how-it-works-heading" className="text-2xl font-semibold tracking-tight">
        How lessons work
      </h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-text">
              {step.icon}
            </span>
            <h3 className="mt-4 font-semibold">
              <span className="sr-only">Step {index + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
