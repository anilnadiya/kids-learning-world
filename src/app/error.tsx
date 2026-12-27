"use client";

import React from "react";
import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import { KidoMascot } from "@/components/mascot/KidoMascot";
import { ToyButton } from "@/components/ui/ToyButton";

export default function GlobalSegmentError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto py-16 text-center space-y-5">
      <div className="flex justify-center">
        <KidoMascot mood="think" size={112} />
      </div>
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#27324A]">
          Oops! Something got bumpy
        </h1>
        <p className="text-base font-semibold text-slate-500">
          Don&apos;t worry, your stars and badges are safe! Let&apos;s try again.
        </p>
      </div>
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <ToyButton variant="primary" size="lg" onClick={reset}>
          <RotateCcw className="w-5 h-5" />
          Try Again
        </ToyButton>
        <Link href="/">
          <ToyButton variant="white" size="lg">
            <Home className="w-5 h-5" />
            Go Home
          </ToyButton>
        </Link>
      </div>
    </div>
  );
}
