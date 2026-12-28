import { GraduationCap } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";

import { MobileNav } from "./mobile-nav";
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
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
