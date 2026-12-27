"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, Flame, Plus, Sparkles, Star } from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { GRADES } from "@/data/types";
import { getAvatar } from "@/data/avatars";
import { formatNumber, getTodayKey } from "@/lib/utils";
import { KidoMascot } from "@/components/mascot/KidoMascot";
import { ToyButton } from "@/components/ui/ToyButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ProfileFormModal } from "@/components/profile/ProfileFormModal";

const WORLD_CARDS = [
  {
    id: "english",
    href: "/english",
    emoji: "🔤",
    gradient: "from-sky-400 to-blue-500",
    border: "border-b-blue-700",
    softBg: "bg-sky-50",
    goal: 40,
  },
  {
    id: "gujarati",
    href: "/gujarati",
    emoji: "અ",
    gradient: "from-pink-400 to-rose-500",
    border: "border-b-rose-700",
    softBg: "bg-pink-50",
    goal: 40,
  },
  {
    id: "math",
    href: "/math",
    emoji: "🧮",
    gradient: "from-violet-400 to-purple-500",
    border: "border-b-purple-700",
    softBg: "bg-violet-50",
    goal: 30,
  },
  {
    id: "gk",
    href: "/gk",
    emoji: "🌍",
    gradient: "from-emerald-400 to-teal-500",
    border: "border-b-teal-700",
    softBg: "bg-emerald-50",
    goal: 36,
  },
  {
    id: "games",
    href: "/games",
    emoji: "🎮",
    gradient: "from-amber-400 to-orange-500",
    border: "border-b-orange-700",
    softBg: "bg-amber-50",
    goal: 5,
  },
  {
    id: "tracing",
    href: "/tracing",
    emoji: "✍️",
    gradient: "from-fuchsia-400 to-pink-500",
    border: "border-b-pink-700",
    softBg: "bg-fuchsia-50",
    goal: 20,
  },
  {
    id: "stories",
    href: "/stories",
    emoji: "📚",
    gradient: "from-indigo-400 to-blue-500",
    border: "border-b-indigo-700",
    softBg: "bg-indigo-50",
    goal: 6,
  },
] as const;

export default function HomePage() {
  const { ready, activeProfile, medium, achievements, activities, moduleCompletionCount, sfx } = useApp();
  const labels = t(medium);
  const [createOpen, setCreateOpen] = useState(false);

  const todayKey = getTodayKey();
  const todayStars = activities
    .filter((a) => a.timestamp.slice(0, 10) === todayKey)
    .reduce((sum, a) => sum + a.starsEarned, 0);
  const DAILY_GOAL = 5;
  const dailyDone = todayStars >= DAILY_GOAL;

  if (!ready) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <KidoMascot size={96} />
        <p className="font-display text-xl font-bold text-slate-500">Loading Kids Learning World...</p>
      </div>
    );
  }

  // First-time friendly onboarding
  if (!activeProfile) {
    return (
      <div className="max-w-2xl mx-auto py-6 sm:py-12">
        <div className="rounded-[2.2rem] bg-white border-4 border-amber-200 border-b-8 border-b-amber-300 p-7 sm:p-10 text-center space-y-5 shadow-xl">
          <div className="flex justify-center">
            <KidoMascot mood="wave" size={128} />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 font-display font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              {labels.noAdsNote}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#27324A]">
              {labels.appName}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-slate-500 max-w-md mx-auto">
              {labels.createFirstSub}
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ToyButton
              variant="meadow"
              size="lg"
              onClick={() => {
                sfx("pop");
                setCreateOpen(true);
              }}
            >
              <Plus className="w-5 h-5" />
              {labels.addChild}
            </ToyButton>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 text-xs sm:text-sm font-display font-bold text-slate-600">
            <div className="rounded-2xl bg-sky-50 p-3 border border-sky-200">
              <div className="text-2xl mb-1">🇬🇧 / 🇮🇳</div>
              English & Gujarati
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 border border-emerald-200">
              <div className="text-2xl mb-1">✈️</div>
              Works Offline
            </div>
            <div className="rounded-2xl bg-pink-50 p-3 border border-pink-200">
              <div className="text-2xl mb-1">🛡️</div>
              100% Ad-Free
            </div>
          </div>
        </div>
        <ProfileFormModal open={createOpen} onClose={() => setCreateOpen(false)} />
      </div>
    );
  }

  const avatar = getAvatar(activeProfile.avatarId);
  const gradeMeta = GRADES.find((g) => g.id === activeProfile.grade);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Playful Greeting Hero */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 border-b-[6px] border-indigo-700 p-5 sm:p-8 text-white shadow-lg">
        {/* Decorative floating circles */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15" />
        <div className="pointer-events-none absolute -bottom-12 left-16 w-32 h-32 rounded-full bg-amber-300/20" />

        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-sm font-display font-bold">
              <span>{avatar.emoji}</span>
              <span>{gradeMeta?.label[medium] ?? activeProfile.grade}</span>
              <span>·</span>
              <span>{medium === "gu" ? "ગુજરાતી માધ્યમ" : "English Medium"}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight drop-shadow-xs">
              {labels.hello}, {activeProfile.name}!
            </h1>
            <p className="text-sky-50 font-semibold text-base sm:text-lg">
              {labels.chooseWorld}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-300 text-slate-900 font-display font-bold text-sm shadow-sm">
                <Star className="w-4 h-4 fill-amber-600 text-amber-700" />
                {formatNumber(activeProfile.stars, medium)} {labels.stars}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-white/25 font-display font-bold text-sm">
                <Flame className="w-4 h-4 fill-amber-300 text-amber-200" />
                {formatNumber(activeProfile.streakDays, medium)} {labels.streak}
              </div>
              <Link
                href="/rewards"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-white/25 hover:bg-white/35 transition-colors font-display font-bold text-sm"
              >
                <Award className="w-4 h-4" />
                {formatNumber(achievements.length, medium)} {labels.badges}
              </Link>
            </div>
          </div>

          <div className="shrink-0">
            <KidoMascot mood="cheer" size={118} />
          </div>
        </div>
      </section>

      {/* Daily Mission Card */}
      <section className="rounded-3xl bg-white border-2 border-amber-200 border-b-[5px] border-b-amber-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl">
            {dailyDone ? "🎉" : "🎯"}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#27324A]">
              {dailyDone
                ? medium === "gu"
                  ? "આજનું મિશન પૂર્ણ! શાબાશ!"
                  : "Today's Quest Complete! Woohoo!"
                : medium === "gu"
                ? "આજનું મિશન: ૫ તારા મેળવો!"
                : "Today's Quest: Earn 5 Stars!"}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              {medium === "gu"
                ? `આજે મેળવેલા તારા: ${formatNumber(todayStars, medium)} / ${formatNumber(DAILY_GOAL, medium)}`
                : `Stars earned today: ${todayStars} / ${DAILY_GOAL}`}
            </p>
          </div>
        </div>
        <div className="w-full sm:w-56 shrink-0">
          <ProgressBar
            value={todayStars}
            max={DAILY_GOAL}
            colorClass={dailyDone ? "bg-emerald-400" : "bg-amber-400"}
            label="Daily star goal"
          />
        </div>
      </section>

      {/* Learning Worlds Grid */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {WORLD_CARDS.map((world) => {
            const isStories = world.id === "stories";
            const meta = isStories
              ? {
                  title: medium === "gu" ? "વાર્તાઓ અને ગીતો" : "Stories & Rhymes",
                  sub: medium === "gu" ? "બાળગીતો અને બોધવાર્તા" : "Sing-alongs & Morals",
                }
              : labels.worlds[world.id];
            const count = isStories
              ? activities.filter((a) => a.category === "stories").length
              : moduleCompletionCount(world.id);
            return (
              <Link
                key={world.id}
                href={world.href}
                onClick={() => sfx("pop")}
                className={`group rounded-[1.8rem] ${world.softBg} border-2 border-white border-b-[6px] ${world.border} p-5 flex flex-col justify-between gap-4 shadow-md transition-all duration-150 hover:-translate-y-1.5 active:translate-y-0.5`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${world.gradient} flex items-center justify-center text-3xl sm:text-4xl text-white font-display font-bold shadow-md group-hover:scale-105 transition-transform border-b-4 border-black/15`}
                  >
                    {world.emoji}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-display font-bold text-slate-600 shadow-xs">
                    {formatNumber(count, medium)} {labels.completed}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#27324A]">
                    {meta.title}
                  </h2>
                  <p className="text-sm font-semibold text-slate-600">{meta.sub}</p>
                </div>

                <ProgressBar
                  value={count}
                  max={world.goal}
                  colorClass={`bg-gradient-to-r ${world.gradient}`}
                  label={meta.title}
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
