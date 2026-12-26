"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Github, Menu, X } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="ProCoder Learning home">
          <span className="brand__mark">
            <BookOpen size={18} aria-hidden="true" />
          </span>
          <span>ProCoder</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                (link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)) &&
                  "is-active",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="icon-button"
            href="https://github.com/ak-procoder/learn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
