import type { Metadata } from "next";
import { Github, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ProCoder Learning about corrections, courses, and contributions.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <main className="legal-page">
      <span className="eyebrow">Contact</span>
      <h1>Corrections, questions, and contributions.</h1>
      <p>
        Report incorrect course content, suggest a lesson, request accessibility
        improvements, or ask about contributing to the project.
      </p>
      <div className="contact-grid">
        <a href={`mailto:${siteConfig.email}`}>
          <Mail size={20} aria-hidden="true" />
          <strong>Email</strong>
          <span>{siteConfig.email}</span>
        </a>
        <a
          href={`${siteConfig.repository}/issues`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={20} aria-hidden="true" />
          <strong>GitHub Issues</strong>
          <span>Open a public content or technical issue</span>
        </a>
      </div>
    </main>
  );
}
