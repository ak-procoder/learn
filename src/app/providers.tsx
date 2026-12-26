"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

import { ProgressProvider } from "@/features/progress/progress-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ProgressProvider>{children}</ProgressProvider>
    </NextThemesProvider>
  );
}
