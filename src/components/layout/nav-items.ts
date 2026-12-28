import { routes } from "@/lib/routes";

export interface NavItem {
  href: string;
  label: string;
}

/** The single list behind both the desktop bar and the phone menu. */
export const navItems: readonly NavItem[] = [
  { href: routes.courses, label: "Courses" },
  { href: routes.blogs, label: "Blog" },
  { href: routes.about, label: "About" },
];

/** A section is active for its own page and every page beneath it. */
export function isActivePath(pathname: string, href: string): boolean {
  const base = href.replace(/\/$/, "");
  return pathname === base || pathname.startsWith(`${base}/`);
}
