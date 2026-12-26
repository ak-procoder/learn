import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const sizes = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

export function Container({
  size = "default",
  className,
  ...props
}: ComponentProps<"div"> & { size?: keyof typeof sizes }) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6", sizes[size], className)} {...props} />;
}
