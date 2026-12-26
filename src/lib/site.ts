const DEFAULT_SITE_URL = "https://procoder.work";

export const siteConfig = {
  name: "ProCoder Learning",
  shortName: "ProCoder",
  description:
    "Open technical courses with accessible reading mode, animated slide decks, code examples, and Mermaid diagrams.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, ""),
  email: "varshi@procoder.work",
  socials: ["https://twitter.com/akprocoder"],
} as const;

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteConfig.url}/`).toString();
}
