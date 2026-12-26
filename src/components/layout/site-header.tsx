import { GraduationCap } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { GithubMark } from "@/components/layout/github-mark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <Container size="wide" className="flex h-14 items-center justify-between gap-4">
        <Link href={routes.home} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground">
            <GraduationCap className="size-4.5" aria-hidden="true" />
          </span>
          {siteConfig.shortName}
        </Link>

        <div className="flex items-center gap-1">
          <NavLinks />
          <a
            href={siteConfig.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hidden sm:inline-flex")}
          >
            <GithubMark />
          </a>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
