import React from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max: number;
  colorClass?: string;
  className?: string;
  label?: string;
}

export function ProgressBar({
  value,
  max,
  colorClass = "bg-emerald-400",
  className,
  label,
}: ProgressBarProps) {
  const safeMax = Math.max(1, max);
  const pct = Math.min(100, Math.round((value / safeMax) * 100));

  return (
    <div
      className={cn(
        "w-full h-4 rounded-full bg-slate-200/80 p-0.5 overflow-hidden border border-slate-200",
        className
      )}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={label}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-500 ease-out", colorClass)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
