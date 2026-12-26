import { Mail } from "lucide-react";
import type { Metadata } from "next";

import { ContentPage } from "@/components/layout/content-page";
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
      intro="Report incorrect content, suggest a lesson, or ask for an accessibility improvement."
    >
      <div className="max-w-md">
        <a href={`mailto:${siteConfig.email}`} className={cardClass}>
          <Mail className="mb-3 size-5 text-accent-text" aria-hidden="true" />
          <span className="font-semibold">Email</span>
          <span className="text-sm text-muted-foreground">{siteConfig.email}</span>
        </a>
      </div>
    </ContentPage>
  );
}
