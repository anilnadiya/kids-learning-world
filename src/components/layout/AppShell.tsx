"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Gamepad2,
  Home,
  PenTool,
  ShieldCheck,
  Star,
  Flame,
  WifiOff,
  Users,
} from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { getAvatar } from "@/data/avatars";
import { t } from "@/data/i18n";
import { updateProfile } from "@/lib/db/repository";
import { cn, formatNumber } from "@/lib/utils";
import { InstallButton } from "./InstallBanner";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { activeProfile, medium, isOnline, rewardToast, dismissToast, sfx } = useApp();
  const labels = t(medium);
  const avatar = getAvatar(activeProfile?.avatarId ?? "lion");

  const toggleLanguage = async () => {
    if (!activeProfile) return;
    sfx("click");
    const nextMedium = activeProfile.medium === "en" ? "gu" : "en";
    await updateProfile(activeProfile.id, { medium: nextMedium });
  };

  const navItems = [
    { href: "/", label: labels.home, icon: Home, color: "text-sky-600" },
    { href: "/games", label: labels.games, icon: Gamepad2, color: "text-violet-600" },
    { href: "/tracing", label: labels.tracing, icon: PenTool, color: "text-pink-600" },
    { href: "/rewards", label: labels.rewards, icon: Award, color: "text-amber-600" },
    { href: "/parent", label: labels.parent, icon: ShieldCheck, color: "text-emerald-600" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Friendly Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFBF0]/90 backdrop-blur-md border-b-2 border-amber-200/70">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-md border-b-4 border-indigo-700 group-hover:scale-105 transition-transform">
              <span className="text-xl sm:text-2xl leading-none" aria-hidden="true">
                ⭐
              </span>
            </div>
            <div className="hidden xs:flex flex-col leading-tight">
              <span className="font-display font-bold text-base sm:text-lg text-[#27324A]">
                {labels.appName}
              </span>
              <span className="text-[11px] font-bold text-amber-600 hidden sm:block">
                {labels.noAdsNote}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-display font-semibold text-sm transition-all border-2",
                    active
                      ? "bg-white border-sky-300 text-[#27324A] toy-shadow-sm"
                      : "border-transparent text-slate-600 hover:bg-white/80 hover:text-[#27324A]"
                  )}
                >
                  <Icon className={cn("w-4 h-4", active ? item.color : "text-slate-400")} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Status + Active Profile Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {!isOnline && (
              <span
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-300"
                title={labels.youAreOffline}
              >
                <WifiOff className="w-3.5 h-3.5" />
                {labels.offlineReady}
              </span>
            )}

            {activeProfile && (
              <>
                <InstallButton />

                <button
                  type="button"
                  onClick={() => void toggleLanguage()}
                  title={medium === "gu" ? "Switch to English" : "ગુજરાતીમાં બદલો"}
                  className="inline-flex items-center h-9 px-2.5 rounded-full bg-white border-2 border-slate-200 border-b-4 border-b-slate-300 font-display font-bold text-xs text-sky-700 hover:bg-sky-50 cursor-pointer transition-colors"
                >
                  {medium === "en" ? "ગુ" : "EN"}
                </button>

                <div
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 font-display font-bold text-amber-900 text-sm"
                  aria-label={`${activeProfile.stars} ${labels.stars}`}
                >
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>{formatNumber(activeProfile.stars, medium)}</span>
                </div>

                <div
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-orange-100 border-2 border-orange-300 font-display font-bold text-orange-800 text-sm"
                  aria-label={`${activeProfile.streakDays} ${labels.streak}`}
                >
                  <Flame className="w-4 h-4 fill-orange-400 text-orange-500" />
                  <span>{formatNumber(activeProfile.streakDays, medium)}</span>
                </div>

                <Link
                  href="/profiles"
                  className="inline-flex items-center gap-2 pl-1.5 pr-2.5 sm:pr-3 py-1 rounded-full bg-white border-2 border-slate-200 border-b-4 border-b-slate-300 hover:bg-sky-50 transition-colors"
                  title={labels.switchChild}
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-lg border-2"
                    style={{ backgroundColor: avatar.bg, borderColor: avatar.border }}
                  >
                    {avatar.emoji}
                  </span>
                  <span className="font-display font-bold text-sm text-[#27324A] max-w-[84px] truncate hidden sm:inline">
                    {activeProfile.name}
                  </span>
                </Link>
              </>
            )}

            {!activeProfile && (
              <>
                <InstallButton />
                <Link
                  href="/profiles"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-sky-500 text-white font-display font-semibold text-sm border-b-4 border-sky-700"
                >
                  <Users className="w-4 h-4" />
                  <span>{labels.profiles}</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-4 sm:pt-6 pb-28 md:pb-12">
        {children}
      </main>

      {/* Celebration Toast */}
      {rewardToast && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm animate-pop-in"
          onClick={dismissToast}
          role="status"
          aria-live="polite"
        >
          <div className="rounded-3xl bg-white border-4 border-amber-300 shadow-2xl px-5 py-3.5 flex items-center gap-3 cursor-pointer">
            <span className="text-3xl shrink-0">
              {rewardToast.badge ? rewardToast.badge.emoji : "🌟"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-base text-[#27324A] truncate">
                {rewardToast.badge
                  ? medium === "gu"
                    ? `નવો બેજ: ${rewardToast.badge.title.gu}!`
                    : `New Badge: ${rewardToast.badge.title.en}!`
                  : labels.greatJob}
              </p>
              <p className="text-xs sm:text-sm font-bold text-amber-600">
                {rewardToast.stars > 0
                  ? `+${formatNumber(rewardToast.stars, medium)} ${labels.stars}! `
                  : ""}
                <span className="text-slate-500">{rewardToast.title}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Kid-Friendly Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t-2 border-amber-200 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all",
                  active ? "bg-sky-50" : "hover:bg-slate-50"
                )}
              >
                <Icon
                  className={cn("w-5 h-5 mb-0.5", active ? item.color : "text-slate-400")}
                />
                <span
                  className={cn(
                    "text-[10px] font-display font-bold leading-tight truncate max-w-full",
                    active ? "text-[#27324A]" : "text-slate-500"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
