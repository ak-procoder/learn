import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Content Use",
  description: "Terms, content permissions, and limitations for ProCoder Learning.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <span className="eyebrow">Legal</span>
      <h1>Terms and content use</h1>
      <p>Last updated: December 26, 2026</p>

      <h2>Educational material</h2>
      <p>
        Course material is provided for general educational use. It is not a
        substitute for professional advice, production documentation, certification
        requirements, or an audited security review.
      </p>

      <h2>Repository content</h2>
      <p>
        Source code and course files are governed by the licenses included in the
        public repository. Check the applicable license before redistributing or
        adapting material.
      </p>

      <h2>AI and search use signals</h2>
      <p>
        Public pages may be indexed for search and directly supplied to AI systems as
        user-requested input. Training on this content is not authorized through the
        site&apos;s current Content-Signal policy:
      </p>
      <code>Content-Signal: search=yes, ai-input=yes, ai-train=no</code>

      <h2>Progress and privacy</h2>
      <p>
        Lesson completion and slide position are stored in the learner&apos;s browser
        local storage. The application does not require an account to read courses.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </main>
  );
}
