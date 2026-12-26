import type { Metadata } from "next";

import { ContentPage } from "@/components/layout/content-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Content Use",
  description: "Terms, content permissions, and limitations for ProCoder Learning.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <ContentPage eyebrow="Legal" title="Terms and content use" intro="Last updated: December 26, 2026.">
      <h2>Educational material</h2>
      <p>
        Course material is provided for general educational use. It is not a substitute for
        professional advice, production documentation, certification requirements, or a security
        review.
      </p>

      <h2>Repository content</h2>
      <p>
        Source code and course files are governed by the licenses in the public repository. Check
        the applicable license before redistributing or adapting material.
      </p>

      <h2>Search and AI use</h2>
      <p>
        Public pages may be indexed for search and supplied to AI systems as user-requested input.
        Training on this content is not authorised under the current content signal:
      </p>
      <pre>
        <code>Content-Signal: search=yes, ai-input=yes, ai-train=no</code>
      </pre>

      <h2>Progress and privacy</h2>
      <p>
        Lesson completion and slide position are stored in your browser&apos;s local storage. No
        account is required and this data is not sent to a server.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </ContentPage>
  );
}
