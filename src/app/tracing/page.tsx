"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ENGLISH_ALPHABET } from "@/data/english";
import { GUJARATI_CONSONANTS, GUJARATI_VOWELS } from "@/data/gujarati";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { AudioButton } from "@/components/ui/AudioButton";
import { TracingCanvas } from "@/components/tracing/TracingCanvas";

type TraceMode = "upper" | "lower" | "cursive" | "numbers" | "gujarati" | "free";

export default function TracingPage() {
  const { medium, sfx, completeItem, isItemCompleted } = useApp();
  const labels = t(medium);

  const [mode, setMode] = useState<TraceMode>("upper");
  const [char, setChar] = useState("A");

  const tabs: TabItem<TraceMode>[] = [
    { id: "upper", label: "ABC", emoji: "🔤" },
    { id: "lower", label: "abc", emoji: "🔡" },
    { id: "cursive", label: medium === "gu" ? "કર્સિવ" : "Cursive", emoji: "✨" },
    { id: "numbers", label: "0–20", emoji: "🔢" },
    { id: "gujarati", label: medium === "gu" ? "ગુજરાતી" : "Gujarati", emoji: "અ" },
    { id: "free", label: medium === "gu" ? "મુક્ત ચિત્ર" : "Free Draw", emoji: "🎨" },
  ];

  const options: string[] =
    mode === "upper"
      ? ENGLISH_ALPHABET.map((l) => l.upper)
      : mode === "lower"
      ? ENGLISH_ALPHABET.map((l) => l.lower)
      : mode === "cursive"
      ? ENGLISH_ALPHABET.map((l) => l.upper)
      : mode === "numbers"
      ? Array.from({ length: 21 }, (_, i) => formatNumber(i, medium))
      : mode === "gujarati"
      ? [...GUJARATI_VOWELS.map((v) => v.char), ...GUJARATI_CONSONANTS.slice(0, 18).map((c) => c.char)]
      : [];

  const traceId = `trace-${mode}-${char}`;
  const currentIdx = options.indexOf(char);
  const goPrev = () => {
    if (options.length === 0) return;
    sfx("click");
    setChar(options[(currentIdx - 1 + options.length) % options.length]);
  };
  const goNext = () => {
    if (options.length === 0) return;
    sfx("click");
    setChar(options[(currentIdx + 1) % options.length]);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.tracing.title}
        subtitle={labels.worlds.tracing.sub}
        emoji="✍️"
        accentClass="from-fuchsia-400 to-pink-500"
      />

      <Tabs
        items={tabs}
        activeId={mode}
        onChange={(next) => {
          setMode(next);
          if (next === "upper" || next === "cursive") setChar("A");
          if (next === "lower") setChar("a");
          if (next === "numbers") setChar(formatNumber(1, medium));
          if (next === "gujarati") setChar("અ");
          if (next === "free") setChar("");
        }}
      />

      {mode !== "free" && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {options.map((item) => {
            const active = char === item;
            const done = isItemCompleted("tracing", `trace-${mode}-${item}`);
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  sfx("click");
                  setChar(item);
                }}
                className={cn(
                  "relative shrink-0 min-w-[50px] h-12 px-2 rounded-2xl border-2 border-b-4 text-xl font-bold cursor-pointer transition-all",
                  mode === "cursive"
                    ? "font-cursive text-2xl"
                    : mode === "gujarati"
                    ? "font-gujarati text-2xl"
                    : "font-display",
                  active
                    ? "bg-pink-500 text-white border-pink-600 border-b-pink-700 scale-105"
                    : done
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                    : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-pink-50"
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      )}

      <BubbleCard className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            {mode !== "free" && (
              <button
                type="button"
                aria-label={labels.prev}
                onClick={goPrev}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-pink-100 text-[#27324A] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <span
              className={cn(
                "text-4xl font-bold text-pink-600 px-1",
                mode === "cursive"
                  ? "font-cursive"
                  : mode === "gujarati"
                  ? "font-gujarati"
                  : "font-display"
              )}
            >
              {mode === "free" ? (medium === "gu" ? "મુક્ત ચિત્રકામ 🎨" : "Free Drawing Pad 🎨") : char}
            </span>
            {mode !== "free" && (
              <button
                type="button"
                aria-label={labels.next}
                onClick={goNext}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-pink-100 text-[#27324A] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
          {mode !== "free" && char && (
            <AudioButton
              text={char}
              lang={mode === "gujarati" ? "gu" : "en"}
              label={labels.listen}
            />
          )}
        </div>

        <TracingCanvas
          guideText={mode === "free" ? "" : char}
          cursive={mode === "cursive"}
          gujarati={mode === "gujarati"}
          showGuideToggle={mode !== "free"}
          height={340}
          completed={isItemCompleted("tracing", traceId)}
          onComplete={() =>
            void completeItem({
              module: "tracing",
              category: mode,
              itemId: traceId,
              title: mode === "free" ? "Creative Drawing" : `Traced ${char}`,
              starsReward: 2,
            })
          }
        />
      </BubbleCard>
    </div>
  );
}
