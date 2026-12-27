"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface KidoMascotProps {
  mood?: "happy" | "cheer" | "think" | "wave";
  size?: number;
  className?: string;
}

// Kido: Our original friendly smiling star buddy mascot (100% inline SVG, 0KB network cost!)
export function KidoMascot({ mood = "happy", size = 96, className }: KidoMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(mood === "cheer" ? "animate-bounce" : "animate-float-slow", className)}
      aria-hidden="true"
    >
      {/* Soft warm halo */}
      <circle cx="60" cy="60" r="52" fill="#FEF3C7" opacity="0.7" />
      <circle cx="60" cy="60" r="44" fill="#FDE68A" opacity="0.55" />

      {/* Sparkle dots */}
      <circle cx="18" cy="28" r="4.5" fill="#F472B6" />
      <circle cx="102" cy="30" r="4" fill="#38BDF8" />
      <circle cx="104" cy="88" r="3.5" fill="#34D399" />
      <circle cx="20" cy="92" r="3.5" fill="#A78BFA" />

      {/* Star body */}
      <path
        d="M60 12C64 12 71 32 74.5 34.5C78 37 99 37 101 41C103 45 87.5 59 86.2 63.2C85 67.5 91.5 88 88 90.8C84.5 93.6 65.5 83.2 60 83.2C54.5 83.2 35.5 93.6 32 90.8C28.5 88 35 67.5 33.8 63.2C32.5 59 17 45 19 41C21 37 42 37 45.5 34.5C49 32 56 12 60 12Z"
        fill="#FBBF24"
        stroke="#D97706"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Gloss highlight */}
      <ellipse cx="47" cy="40" rx="7" ry="4" transform="rotate(-24 47 40)" fill="#FEF9C3" opacity="0.8" />

      {/* Little rosy cheeks */}
      <ellipse cx="41" cy="61" rx="6" ry="3.8" fill="#FB7185" opacity="0.65" />
      <ellipse cx="79" cy="61" rx="6" ry="3.8" fill="#FB7185" opacity="0.65" />

      {/* Eyes */}
      {mood === "cheer" ? (
        <>
          <path d="M41 53C43 48 49 48 51 53" stroke="#27324A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M69 53C71 48 77 48 79 53" stroke="#27324A" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="47" cy="52" r="5" fill="#27324A" />
          <circle cx="73" cy="52" r="5" fill="#27324A" />
          <circle cx="45.5" cy="50.2" r="1.8" fill="#FFFFFF" />
          <circle cx="71.5" cy="50.2" r="1.8" fill="#FFFFFF" />
        </>
      )}

      {/* Smile */}
      {mood === "think" ? (
        <path d="M54 65C57 63 63 63 66 65" stroke="#27324A" strokeWidth="3.5" strokeLinecap="round" />
      ) : mood === "cheer" ? (
        <path
          d="M49 62C52 74 68 74 71 62Z"
          fill="#F43F5E"
          stroke="#27324A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M50 63C54 71 66 71 70 63"
          stroke="#27324A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {/* Waving little sparkle hand */}
      {mood === "wave" && (
        <circle cx="101" cy="58" r="5" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
      )}
    </svg>
  );
}
