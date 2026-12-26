import type { Metadata } from "next";

import { ContentPage } from "@/components/layout/content-page";

export const metadata: Metadata = {
  title: "About",
  description: "Learn why ProCoder Learning publishes open, focused technical courses.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="About"
      title="Technical learning without artificial barriers."
      intro="ProCoder Learning is an open educational project. Lessons are portable Markdown that can be studied as documentation or presented as slides."
    >
      <h2>What you get</h2>
      <ul>
        <li>Open course material maintained in a public repository</li>
        <li>Reading and presentation modes generated from the same source</li>
        <li>Code examples, comparison tables, and diagrams</li>
        <li>Progress saved locally, with no account required</li>
      </ul>
      <h2>Content principles</h2>
      <p>
        The project prioritises accuracy, clear structure, accessibility, and inspectable source
        material. Corrections and new courses are welcome through the public GitHub repository.
      </p>
    </ContentPage>
  );
}
