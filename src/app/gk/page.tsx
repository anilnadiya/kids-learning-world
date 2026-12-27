"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { GK_CATEGORIES, type GkItem } from "@/data/gk";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { AudioButton } from "@/components/ui/AudioButton";
import { ToyButton } from "@/components/ui/ToyButton";

export default function GkPage() {
  const { medium, speak, sfx, completeItem, isItemCompleted } = useApp();
  const labels = t(medium);

  const [catId, setCatId] = useState(GK_CATEGORIES[0].id);
  const category = GK_CATEGORIES.find((c) => c.id === catId) ?? GK_CATEGORIES[0];

  const handleLearn = (item: GkItem) => {
    sfx("pop");
    speak(
      `${item[medium]}. ${item.fact[medium]}`,
      medium,
      `${item.en}. ${item.fact.en}`
    );
    void completeItem({
      module: "gk",
      category: category.id,
      itemId: item.id,
      title: `${item.emoji} ${item[medium]}`,
      starsReward: 1,
      silentIfAlreadyDone: true,
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.gk.title}
        subtitle={labels.worlds.gk.sub}
        emoji="🌍"
        accentClass="from-emerald-400 to-teal-500"
      />

      {/* 12 Category Pills */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {GK_CATEGORIES.map((cat) => {
          const active = cat.id === category.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                sfx("click");
                setCatId(cat.id);
              }}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-2xl border-2 border-b-4 transition-all cursor-pointer",
                active
                  ? "bg-emerald-500 text-white border-emerald-600 border-b-emerald-700 scale-[1.03] shadow-sm"
                  : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-emerald-50"
              )}
            >
              <span className="text-2xl sm:text-3xl leading-none mb-1">{cat.emoji}</span>
              <span className="font-display text-xs font-bold text-center leading-tight">
                {cat.title[medium]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Banner */}
      <div
        className="rounded-3xl border-2 px-5 py-3.5 flex items-center justify-between gap-3"
        style={{ backgroundColor: category.bg, borderColor: category.border }}
      >
        <div className="flex items-center gap-3">
          <span className="text-4xl">{category.emoji}</span>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              {category.title[medium]}
            </h2>
            <p className="text-xs font-bold text-slate-600">
              {medium === "gu"
                ? `${category.title.en} · શીખવા માટે કાર્ડ પર ટેપ કરો!`
                : `${category.title.gu} · Tap any card to listen & learn!`}
            </p>
          </div>
        </div>
      </div>

      {/* Illustrated Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {category.items.map((item) => {
          const done = isItemCompleted("gk", item.id);
          return (
            <BubbleCard
              key={item.id}
              interactive
              onClick={() => handleLearn(item)}
              className="relative flex flex-col items-center text-center gap-2.5"
            >
              {done && (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-3 right-3" />
              )}

              {item.color ? (
                <div
                  className="w-18 h-18 rounded-full border-4 border-white shadow-md"
                  style={{ backgroundColor: item.color }}
                />
              ) : (
                <div className="text-6xl leading-none py-1">{item.emoji}</div>
              )}

              <div className="space-y-0.5">
                <h3 className="font-display text-2xl font-bold text-[#27324A]">
                  {item[medium]}
                </h3>
                <p className="text-sm font-bold text-emerald-700">
                  {medium === "gu" ? item.en : item.gu}
                </p>
              </div>

              <p className="text-xs font-semibold text-slate-500 leading-relaxed flex-1">
                {item.fact[medium]}
              </p>

              <div className="flex items-center gap-2 pt-1">
                <AudioButton
                  text={`${item[medium]}. ${item.fact[medium]}`}
                  lang={medium}
                  fallbackText={`${item.en}. ${item.fact.en}`}
                />
                {!done && (
                  <ToyButton
                    variant="meadow"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLearn(item);
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {medium === "gu" ? "શીખો" : "Learn"}
                  </ToyButton>
                )}
              </div>
            </BubbleCard>
          );
        })}
      </div>
    </div>
  );
}
