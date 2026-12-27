"use client";

import React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "sun" | "berry" | "meadow" | "grape" | "white" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-sky-500 text-white border-b-4 border-sky-700 hover:bg-sky-400 active:border-b-0 active:translate-y-1",
  sun: "bg-amber-400 text-slate-900 border-b-4 border-amber-600 hover:bg-amber-300 active:border-b-0 active:translate-y-1",
  berry:
    "bg-pink-500 text-white border-b-4 border-pink-700 hover:bg-pink-400 active:border-b-0 active:translate-y-1",
  meadow:
    "bg-emerald-500 text-white border-b-4 border-emerald-700 hover:bg-emerald-400 active:border-b-0 active:translate-y-1",
  grape:
    "bg-violet-500 text-white border-b-4 border-violet-700 hover:bg-violet-400 active:border-b-0 active:translate-y-1",
  white:
    "bg-white text-[#27324A] border-2 border-slate-200 border-b-4 border-b-slate-300 hover:bg-amber-50/60 active:border-b-2 active:translate-y-0.5",
  danger:
    "bg-rose-500 text-white border-b-4 border-rose-700 hover:bg-rose-400 active:border-b-0 active:translate-y-1",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-2xl min-h-[40px]",
  md: "px-5 py-3 text-base rounded-2xl min-h-[48px]",
  lg: "px-7 py-4 text-lg rounded-3xl min-h-[56px]",
};

export interface ToyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function ToyButton({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ToyButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide transition-all duration-150 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
