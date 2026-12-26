import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-6 items-center justify-center rounded-md border border-b-2 bg-surface px-1.5 py-0.5 font-mono text-xs font-medium text-foreground",
        className,
      )}
      {...props}
    />
  );
}
