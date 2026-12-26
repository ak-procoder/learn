const DEFAULT_SITE_URL = "https://learn.procoder.work";

export const siteConfig = {
  name: "ProCoder Learning",
  shortName: "ProCoder",
  description:
    "Open technical courses with accessible reading mode, animated slide decks, code examples, and Mermaid diagrams.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, ""),
  email: "info@procoder.work",
  github: "https://github.com/ak-procoder",
  repository: "https://github.com/ak-procoder/learn",
  socials: [
    "https://github.com/ak-procoder",
    "https://github.com/ak-procoder/learn",
    "https://twitter.com/akprocoder",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteConfig.url}/`).toString();
}
