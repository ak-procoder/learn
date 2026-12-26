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
      intro="ProCoder Learning is a free educational project. Every lesson can be studied as an article or presented as slides."
    >
      <h2>What you get</h2>
      <ul>
        <li>Free course material you can read in full</li>
        <li>Reading and presentation modes generated from the same source</li>
        <li>Code examples, comparison tables, and diagrams</li>
        <li>Progress saved locally, with no account required</li>
      </ul>
      <h2>Content principles</h2>
      <p>
        The project prioritises accuracy, clear structure, and accessibility. Corrections and new
        course suggestions are welcome through the contact page.
      </p>
    </ContentPage>
  );
}
