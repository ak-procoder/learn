import { Mail } from "lucide-react";
import type { Metadata } from "next";

import { ContentPage } from "@/components/layout/content-page";
import { GithubMark } from "@/components/layout/github-mark";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ProCoder Learning about corrections, courses, and contributions.",
  alternates: { canonical: "/contact/" },
};

const cardClass =
  "not-prose flex flex-col gap-1 rounded-2xl border bg-surface p-5 transition-colors hover:border-accent/60";

export default function ContactPage() {
  return (
    <ContentPage
      eyebrow="Contact"
      title="Corrections, questions, and contributions."
      intro="Report incorrect content, suggest a lesson, ask for an accessibility improvement, or offer to contribute."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${siteConfig.email}`} className={cardClass}>
          <Mail className="mb-3 size-5 text-accent-text" aria-hidden="true" />
          <span className="font-semibold">Email</span>
          <span className="text-sm text-muted-foreground">{siteConfig.email}</span>
        </a>
        <a
          href={`${siteConfig.repository}/issues`}
          target="_blank"
          rel="noopener noreferrer"
          className={cardClass}
        >
          <GithubMark className="mb-3 size-5 text-accent-text" />
          <span className="font-semibold">GitHub issues</span>
          <span className="text-sm text-muted-foreground">Open a public content or technical issue</span>
        </a>
      </div>
    </ContentPage>
  );
}
