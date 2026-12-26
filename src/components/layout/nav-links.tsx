"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const links = [
  { href: routes.courses, label: "Courses", className: "" },
  // Secondary links live in the footer on phones, where header space is scarce.
  { href: routes.blogs, label: "Blog", className: "hidden sm:block" },
  { href: routes.about, label: "About", className: "hidden sm:block" },
] as const;

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex items-center gap-1">
      {links.map(({ href, label, className }) => {
        const active = pathname.startsWith(href.replace(/\/$/, ""));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-md px-2 py-1.5 text-sm sm:px-3 font-medium text-muted-foreground transition-colors hover:text-foreground",
              active && "bg-muted text-foreground",
              className,
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
