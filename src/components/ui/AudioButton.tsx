"use client";

import React from "react";
import { RotateCcw, Turtle, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import type { SpeechLang } from "@/hooks/useSpeech";

interface AudioButtonProps {
  text: string;
  lang?: SpeechLang;
  fallbackText?: string;
  clipKey?: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
}

export function AudioButton({
  text,
  lang,
  fallbackText,
  clipKey,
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
        speak(text, lang ?? medium, fallbackText, { clipKey });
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

interface SpeechControlsProps {
  text: string;
  lang?: SpeechLang;
  fallbackText?: string;
  clipKey?: string;
  className?: string;
  compact?: boolean;
  onAfterPlay?: () => void;
}

/**
 * Full child-friendly pronunciation bar: Listen · Slow · Repeat.
 * Uses Indian English (en-IN) by default for English content.
 */
export function SpeechControls({
  text,
  lang = "en-IN",
  fallbackText,
  clipKey,
  className,
  compact = false,
  onAfterPlay,
}: SpeechControlsProps) {
  const { speak, speakSlow, sfx, medium } = useApp();
  const isGu = medium === "gu";

  const playNormal = (e: React.MouseEvent) => {
    e.stopPropagation();
    sfx("pop");
    speak(text, lang, fallbackText, { clipKey });
    onAfterPlay?.();
  };

  const playSlow = (e: React.MouseEvent) => {
    e.stopPropagation();
    sfx("click");
    speakSlow(text, lang, fallbackText, clipKey);
    onAfterPlay?.();
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5 flex-wrap justify-center", className)}>
      <button
        type="button"
        onClick={playNormal}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-full bg-sky-500 text-white border-b-[3px] border-sky-700 font-display font-semibold cursor-pointer transition-all hover:bg-sky-400 active:translate-y-0.5",
          compact ? "h-9 px-3 text-xs" : "h-11 px-4 text-sm"
        )}
      >
        <Volume2 className="w-4 h-4 shrink-0" />
        <span>{isGu ? "સાંભળો" : "Listen"}</span>
      </button>

      <button
        type="button"
        onClick={playSlow}
        title={isGu ? "ધીમેથી સાંભળો" : "Listen slowly"}
        aria-label={isGu ? "ધીમેથી સાંભળો" : "Listen slowly"}
        className={cn(
          "inline-flex items-center justify-center gap-1 rounded-full bg-amber-100 text-amber-900 border-2 border-amber-300 border-b-[3px] border-b-amber-400 font-display font-semibold cursor-pointer transition-all hover:bg-amber-200 active:translate-y-0.5",
          compact ? "h-9 px-2.5 text-xs" : "h-11 px-3.5 text-sm"
        )}
      >
        <Turtle className="w-4 h-4 shrink-0" />
        {!compact && <span>{isGu ? "ધીમે" : "Slow"}</span>}
      </button>

      <button
        type="button"
        onClick={playNormal}
        title={isGu ? "ફરીથી સાંભળો" : "Repeat"}
        aria-label={isGu ? "ફરીથી સાંભળો" : "Repeat"}
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-white text-sky-700 border-2 border-sky-200 border-b-[3px] border-b-sky-300 cursor-pointer transition-all hover:bg-sky-50 active:translate-y-0.5",
          compact ? "h-9 w-9" : "h-11 w-11"
        )}
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
}
