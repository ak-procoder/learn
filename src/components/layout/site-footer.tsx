import Link from "next/link";

import { Container } from "@/components/ui/container";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

const footerLinks = [
  { href: routes.courses, label: "Courses" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
  { href: routes.terms, label: "Terms" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <Container size="wide" className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold tracking-tight">{siteConfig.name}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Free, open technical courses you can read or present.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {footerLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="text-muted-foreground hover:text-foreground">
              {label}
            </Link>
          ))}
          <a
            href={siteConfig.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            GitHub
          </a>
        </nav>
      </Container>
      <Container size="wide" className="pb-8 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {siteConfig.shortName}
      </Container>
    </footer>
  );
}
