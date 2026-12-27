"use client";

import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { KidoMascot } from "@/components/mascot/KidoMascot";
import { ToyButton } from "@/components/ui/ToyButton";

export default function NotFoundPage() {
  return (
    <div className="max-w-lg mx-auto py-16 text-center space-y-5">
      <div className="flex justify-center">
        <KidoMascot mood="wave" size={116} />
      </div>
      <div className="space-y-2">
        <p className="font-display text-6xl font-bold text-sky-500">404</p>
        <h1 className="font-display text-3xl font-bold text-[#27324A]">
          We couldn&apos;t find that island!
        </h1>
        <p className="text-base font-semibold text-slate-500">
          Let&apos;s fly back home and keep earning shiny stars!
        </p>
      </div>
      <Link href="/">
        <ToyButton variant="meadow" size="lg">
          <Home className="w-5 h-5" />
          Back to Home
        </ToyButton>
      </Link>
    </div>
  );
}
