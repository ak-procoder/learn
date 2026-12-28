"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { isActivePath, navItems } from "./nav-items";

/** Phone navigation: the header has no room for every link, so they live in a menu. */
export function MobileNav() {
  const pathname = usePathname();
  // Remember where the menu was opened. It closes by itself when the route changes.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const close = () => setOpenedOn(null);

  return (
    <div className="sm:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpenedOn(pathname)}
      >
        <Menu />
      </Button>

      <Dialog open={open} onClose={close} title="Menu" placement="right">
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1 p-3">
            {navItems.map(({ href, label }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-12 items-center rounded-lg px-4 text-base font-medium transition-colors hover:bg-muted",
                      active ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Dialog>
    </div>
  );
}
