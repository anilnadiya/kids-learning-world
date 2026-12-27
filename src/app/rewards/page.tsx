"use client";

import React from "react";
import { Flame, Lock, Star, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { STICKERS } from "@/data/stickers";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn, formatNumber } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { KidoMascot } from "@/components/mascot/KidoMascot";

export default function RewardsPage() {
  const { activeProfile, achievements, medium, completedIds, sfx, speak } = useApp();
  const labels = t(medium);

  const unlockedSet = new Set(achievements.map((a) => a.badgeId));
  const currentStars = activeProfile?.stars ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title={labels.rewards}
        subtitle={
          medium === "gu"
            ? "તમારા બધા તારા અને ચમકતા બેજ જુઓ!"
            : "Look at all the stars and badges you've earned!"
        }
        emoji="🏆"
        accentClass="from-amber-400 to-yellow-500"
      />

      {/* Treasure Summary */}
      <BubbleCard tone="sun" className="flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <KidoMascot mood="cheer" size={92} />
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#27324A]">
              {activeProfile?.name ?? labels.appName}
            </h2>
            <p className="text-sm font-bold text-amber-800">
              {formatNumber(unlockedSet.size, medium)} / {formatNumber(ACHIEVEMENTS.length, medium)}{" "}
              {labels.badges}
            </p>
            <ProgressBar
              value={unlockedSet.size}
              max={ACHIEVEMENTS.length}
              colorClass="bg-amber-400"
              className="w-52 sm:w-64"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white px-4 py-3 border-2 border-amber-200">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500 mx-auto mb-1" />
            <div className="font-display text-2xl font-bold text-[#27324A]">
              {formatNumber(activeProfile?.stars ?? 0, medium)}
            </div>
            <div className="text-[11px] font-bold text-slate-500">{labels.stars}</div>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 border-2 border-orange-200">
            <Flame className="w-5 h-5 fill-orange-400 text-orange-500 mx-auto mb-1" />
            <div className="font-display text-2xl font-bold text-[#27324A]">
              {formatNumber(activeProfile?.streakDays ?? 0, medium)}
            </div>
            <div className="text-[11px] font-bold text-slate-500">{labels.streak}</div>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 border-2 border-emerald-200">
            <Trophy className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
            <div className="font-display text-2xl font-bold text-[#27324A]">
              {formatNumber(completedIds.size, medium)}
            </div>
            <div className="text-[11px] font-bold text-slate-500">{labels.completed}</div>
          </div>
        </div>
      </BubbleCard>

      {/* Badges Wall */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {ACHIEVEMENTS.map((badge) => {
          const unlocked = unlockedSet.has(badge.id);
          return (
            <BubbleCard
              key={badge.id}
              className={cn(
                "text-center flex flex-col items-center gap-2 transition-all",
                unlocked ? "bg-white border-amber-300" : "bg-slate-50/90 opacity-70"
              )}
            >
              <div
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold border-4 shadow-sm",
                  unlocked ? "border-white text-white" : "bg-slate-200 border-slate-300 text-slate-400"
                )}
                style={unlocked ? { backgroundColor: badge.color } : undefined}
              >
                {unlocked ? badge.emoji : <Lock className="w-6 h-6" />}
              </div>
              <h3 className="font-display text-lg font-bold text-[#27324A]">
                {badge.title[medium]}
              </h3>
              <p className="text-xs font-semibold text-slate-500 leading-snug">
                {badge.description[medium]}
              </p>
              <span
                className={cn(
                  "px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold",
                  unlocked ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-500"
                )}
              >
                {unlocked ? (medium === "gu" ? "મેળવ્યું!" : "Unlocked!") : medium === "gu" ? "બાકી" : "Locked"}
              </span>
            </BubbleCard>
          );
        })}
      </div>

      {/* Collectible Sticker Book */}
      <BubbleCard tone="berry" className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#27324A]">
            {medium === "gu" ? "✨ મારી સ્ટીકર બુક" : "✨ My Sticker Book"}
          </h2>
          <p className="text-sm font-semibold text-pink-700">
            {medium === "gu"
              ? "તારા મેળવીને નવા જાદુઈ સ્ટીકરો ખોલો!"
              : "Collect stars to unlock magical stickers — you never lose your stars!"}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STICKERS.map((st) => {
            const owned = currentStars >= st.starsRequired;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  if (owned) {
                    sfx("star");
                    speak(st.name[medium], medium, st.name.en);
                  } else {
                    sfx("click");
                  }
                }}
                className={cn(
                  "rounded-3xl p-4 border-2 border-b-4 flex flex-col items-center gap-1.5 transition-all cursor-pointer",
                  owned
                    ? "bg-white border-pink-300 border-b-pink-400 hover:-translate-y-1 hover:scale-[1.02]"
                    : "bg-white/50 border-dashed border-slate-300 opacity-65"
                )}
                style={owned ? { backgroundColor: st.bg } : undefined}
              >
                <span className={cn("text-5xl leading-none", !owned && "grayscale")}>
                  {st.emoji}
                </span>
                <span className="font-display font-bold text-sm text-[#27324A]">
                  {st.name[medium]}
                </span>
                <span className="text-[11px] font-display font-bold text-amber-700">
                  {owned
                    ? medium === "gu" ? "ખુલી ગયું!" : "Collected!"
                    : `⭐ ${formatNumber(st.starsRequired, medium)}`}
                </span>
              </button>
            );
          })}
        </div>
      </BubbleCard>
    </div>
  );
}
