"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  emoji: string;
  accentClass?: string;
  backHref?: string;
  rightSlot?: React.ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  emoji,
  accentClass = "from-sky-400 to-blue-500",
  backHref = "/",
  rightSlot,
}: PageHeaderProps) {
  const { medium } = useApp();
  const labels = t(medium);

  return (
    <div className="mb-5 sm:mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          aria-label={labels.home}
          className="w-11 h-11 shrink-0 rounded-2xl bg-white border-2 border-slate-200 border-b-4 border-b-slate-300 flex items-center justify-center text-[#27324A] hover:bg-sky-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div
          className={cn(
            "w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl sm:text-3xl shadow-md border-b-4 border-black/15",
            accentClass
          )}
        >
          <span aria-hidden="true">{emoji}</span>
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#27324A] leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm sm:text-base font-semibold text-slate-500 leading-snug">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
