import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn why ProCoder Learning publishes open, focused technical courses.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main className="legal-page">
      <span className="eyebrow">About ProCoder Learning</span>
      <h1>Technical learning without artificial barriers.</h1>
      <p>
        ProCoder Learning is an open educational project for focused technical
        instruction. Lessons are stored as portable Markdown and can be studied as
        accessible documentation or presented as animated slide decks.
      </p>
      <h2>What the project provides</h2>
      <ul>
        <li>Open course material maintained in a public repository</li>
        <li>Reading and presentation modes from the same source</li>
        <li>Code examples, comparison tables, and vector diagrams</li>
        <li>Local progress without requiring an account</li>
      </ul>
      <h2>Content principles</h2>
      <p>
        The project prioritizes accuracy, clear structure, accessibility, and
        inspectable source material. Corrections and course contributions can be
        submitted through the public GitHub repository.
      </p>
    </main>
  );
}
