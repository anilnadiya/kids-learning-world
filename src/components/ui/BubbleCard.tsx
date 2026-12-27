import React from "react";
import { cn } from "@/lib/utils";

interface BubbleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  tone?: "white" | "sky" | "sun" | "berry" | "meadow" | "grape" | "orange";
}

const TONE_MAP = {
  white: "bg-white border-slate-200/80 border-b-slate-300/90",
  sky: "bg-sky-50 border-sky-200 border-b-sky-300",
  sun: "bg-amber-50 border-amber-200 border-b-amber-300",
  berry: "bg-pink-50 border-pink-200 border-b-pink-300",
  meadow: "bg-emerald-50 border-emerald-200 border-b-emerald-300",
  grape: "bg-violet-50 border-violet-200 border-b-violet-300",
  orange: "bg-orange-50 border-orange-200 border-b-orange-300",
};

export function BubbleCard({
  interactive = false,
  tone = "white",
  className,
  children,
  ...props
}: BubbleCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border-2 border-b-[5px] p-5 shadow-[0_8px_20px_-14px_rgba(39,50,74,0.22)]",
        TONE_MAP[tone],
        interactive &&
          "cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:translate-y-0.5 active:border-b-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
