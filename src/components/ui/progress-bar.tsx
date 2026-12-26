import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** Percentage from 0 to 100. */
  value: number;
  /** Accessible name describing what is being measured. */
  label: string;
  tone?: "accent" | "success";
  className?: string;
}

export function ProgressBar({ value, label, tone = "accent", className }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-300",
          tone === "success" ? "bg-success" : "bg-accent",
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
