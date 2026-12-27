"use client";

import React from "react";
import { Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import type { Medium } from "@/data/types";

interface AudioButtonProps {
  text: string;
  lang?: Medium | "en-IN" | "en-US" | "gu-IN";
  fallbackText?: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
}

export function AudioButton({
  text,
  lang,
  fallbackText,
  label,
  size = "sm",
  className,
  onClick,
}: AudioButtonProps) {
  const { speak, sfx, medium } = useApp();

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        sfx("pop");
        speak(text, lang ?? medium, fallbackText);
        onClick?.();
      }}
      aria-label={label ?? `Listen to ${text}`}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full bg-sky-100 text-sky-700 border-2 border-sky-200 border-b-sky-300 font-display font-semibold cursor-pointer transition-all hover:bg-sky-200 active:translate-y-0.5",
        size === "sm" ? "h-10 min-w-[40px] px-3 text-sm" : "h-12 min-w-[48px] px-4 text-base",
        className
      )}
    >
      <Volume2 className={size === "sm" ? "w-4 h-4 shrink-0" : "w-5 h-5 shrink-0"} />
      {label && <span>{label}</span>}
    </button>
  );
}
