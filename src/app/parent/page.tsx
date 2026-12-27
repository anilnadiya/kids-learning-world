"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Download,
  Lock,
  Printer,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  Volume2,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { GRADES } from "@/data/types";
import { getAvatar } from "@/data/avatars";
import { APP_CONFIG } from "@/config/app";
import { getEnabledWorlds } from "@/config/worlds";
import { getWorldProgressCount } from "@/data/registry";
import { getPendingSyncCount } from "@/lib/sync";
import { exportBackupJson, importBackupJson, resetAllData } from "@/lib/db/repository";
import { formatNumber, formatRelativeDate } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ToyButton } from "@/components/ui/ToyButton";
import { ProgressBar } from "@/components/ui/ProgressBar";

const ENABLED_WORLDS = getEnabledWorlds();

export default function ParentPage() {
  const {
    profiles,
    activeProfile,
    progress,
    activities,
    settings,
    medium,
    saveSettings,
    hasIndianEnglishVoice,
    englishVoices,
    activeEnglishVoiceName,
    speak,
    sfx,
  } = useApp();
  const labels = t(medium);
  const [queuedChanges, setQueuedChanges] = useState(0);

  useEffect(() => {
    void getPendingSyncCount().then(setQueuedChanges).catch(() => undefined);
  }, [activities.length, profiles.length]);

  // Kid-proof arithmetic gate (randomized in useEffect to avoid SSR hydration mismatch)
  const [unlocked, setUnlocked] = useState(false);
  const [gate, setGate] = useState({ a: 14, b: 7, answer: 21 });
  useEffect(() => {
    const a = 12 + Math.floor(Math.random() * 9);
    const b = 5 + Math.floor(Math.random() * 8);
    setGate({ a, b, answer: a + b });
  }, []);
  const [gateInput, setGateInput] = useState("");
  const [gateError, setGateError] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(gateInput.trim()) === gate.answer) {
      sfx("success");
      setUnlocked(true);
      setGateError(false);
    } else {
      sfx("wrong");
      setGateError(true);
    }
  };

  const handleExport = async () => {
    const json = await exportBackupJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kids-learning-world-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(labels.backupSaved);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importBackupJson(text);
      setStatusMsg(labels.backupRestored);
    } catch {
      setStatusMsg("Invalid backup file.");
    }
    e.target.value = "";
  };

  const handleReset = async () => {
    const ok = window.confirm(
      "This will erase all local child profiles and progress on this device. Export a backup first if needed. Continue?"
    );
    if (!ok) return;
    await resetAllData();
    setStatusMsg("All local data cleared.");
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto py-8">
        <BubbleCard className="text-center space-y-5 p-7">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold text-[#27324A]">
              {labels.parentGateTitle}
            </h1>
            <p className="text-sm font-semibold text-slate-500">{labels.parentGateDesc}</p>
          </div>
          <form onSubmit={handleGateSubmit} className="space-y-4">
            <div className="font-display text-3xl font-bold text-emerald-700">
              {gate.a} + {gate.b} = ?
            </div>
            <input
              type="number"
              inputMode="numeric"
              value={gateInput}
              onChange={(e) => {
                setGateInput(e.target.value);
                setGateError(false);
              }}
              placeholder="Answer"
              className="w-36 h-13 mx-auto block text-center rounded-2xl border-2 border-slate-300 focus:border-emerald-500 focus:outline-none font-display text-2xl font-bold"
              autoFocus
            />
            {gateError && (
              <p className="text-sm font-bold text-rose-600">Try again!</p>
            )}
            <ToyButton type="submit" variant="meadow" size="lg" className="w-full">
              <ShieldCheck className="w-5 h-5" />
              {labels.unlock}
            </ToyButton>
          </form>
        </BubbleCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={labels.parentDashboard}
        subtitle={
          medium === "gu"
            ? "પ્રગતિ, સેટિંગ્સ અને બેકઅપ વ્યવસ્થાપન"
            : "Track progress, manage profiles, audio & offline backups."
        }
        emoji="🛡️"
        accentClass="from-emerald-400 to-teal-500"
        rightSlot={
          <Link href="/profiles">
            <ToyButton variant="primary" size="sm">
              <Users className="w-4 h-4" />
              {labels.switchChild}
            </ToyButton>
          </Link>
        }
      />

      {statusMsg && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 px-4 py-2.5 text-sm font-bold text-emerald-800">
          {statusMsg}
        </div>
      )}

      {/* Family Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {profiles.map((p) => {
          const av = getAvatar(p.avatarId);
          const gradeMeta = GRADES.find((g) => g.id === p.grade);
          return (
            <BubbleCard
              key={p.id}
              tone={activeProfile?.id === p.id ? "sky" : "white"}
              className="flex items-center gap-3.5"
            >
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center text-3xl border-2 shrink-0"
                style={{ backgroundColor: av.bg, borderColor: p.themeColor }}
              >
                {av.emoji}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#27324A] truncate">{p.name}</h3>
                <p className="text-xs font-bold text-slate-500">
                  {gradeMeta?.label[medium]} · {p.medium === "gu" ? "ગુજરાતી" : "English"}
                </p>
                <p className="text-xs font-bold text-amber-700 mt-0.5">
                  ⭐ {formatNumber(p.stars, medium)} · 🔥 {formatNumber(p.streakDays, medium)}
                </p>
              </div>
            </BubbleCard>
          );
        })}
      </div>

      {/* Progress by Module + Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BubbleCard className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#27324A]">
            {labels.moduleProgress} {activeProfile ? `— ${activeProfile.name}` : ""}
          </h2>
          <div className="space-y-3">
            {ENABLED_WORLDS.map((w) => {
              const count = getWorldProgressCount(w, progress);
              return (
                <div key={w.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>
                      {w.emoji} {w.title[medium]}
                    </span>
                    <span className="text-slate-500">
                      {formatNumber(count, medium)} / {formatNumber(w.goal, medium)}
                    </span>
                  </div>
                  <ProgressBar value={count} max={w.goal} colorClass={w.barColor} />
                </div>
              );
            })}
          </div>
          <p className="text-[11px] font-bold text-slate-400 pt-2 border-t border-slate-100">
            v{APP_CONFIG.version} · Local-First Storage · {queuedChanges} updates queued for future cloud sync
          </p>
        </BubbleCard>

        <BubbleCard className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#27324A]">
            ⚙️ Preferences & Safety
          </h2>

          <div className="space-y-3">
            {(
              [
                {
                  key: "soundEnabled",
                  label: labels.soundEffects,
                  icon: Sparkles,
                  val: settings.soundEnabled,
                },
                {
                  key: "speechEnabled",
                  label: labels.voiceAudio,
                  icon: Volume2,
                  val: settings.speechEnabled,
                },
                {
                  key: "reducedMotion",
                  label: labels.reducedMotion,
                  icon: ShieldCheck,
                  val: settings.reducedMotion,
                },
              ] as const
            ).map((opt) => (
              <label
                key={opt.key}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2.5 font-display font-bold text-[#27324A]">
                  <opt.icon className="w-5 h-5 text-sky-600" />
                  {opt.label}
                </span>
                <input
                  type="checkbox"
                  checked={opt.val}
                  onChange={(e) => void saveSettings({ [opt.key]: e.target.checked })}
                  className="w-5 h-5 accent-emerald-500 cursor-pointer"
                />
              </label>
            ))}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold text-sm text-[#27324A]">
                  {medium === "gu" ? "બોલવાની ઝડપ (Voice Speed)" : "Voice Speed"}
                </p>
                <span className="text-[11px] font-bold text-sky-700">
                  {hasIndianEnglishVoice ? "🇮🇳 en-IN Active" : "Default Voice"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { label: medium === "gu" ? "ધીમી" : "Slow", rate: 0.68 },
                    { label: medium === "gu" ? "સામાન્ય" : "Normal", rate: 0.88 },
                    { label: medium === "gu" ? "ઝડપી" : "Fast", rate: 1.05 },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.rate}
                    type="button"
                    onClick={() => void saveSettings({ speechRate: s.rate })}
                    className={`py-2 rounded-xl font-display font-bold text-xs sm:text-sm border-2 cursor-pointer transition-all ${
                      Math.abs(settings.speechRate - s.rate) < 0.05
                        ? "bg-sky-500 text-white border-sky-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-sky-50"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {englishVoices.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-slate-600">
                      Indian English Voice (en-IN preferred)
                    </label>
                    <button
                      type="button"
                      onClick={() => speak("A for Apple. Welcome to Kids Learning World!", "en-IN")}
                      className="text-xs font-display font-bold text-sky-700 hover:underline cursor-pointer"
                    >
                      Test Voice
                    </button>
                  </div>
                  <select
                    value={settings.preferredEnglishVoiceURI ?? ""}
                    onChange={(e) =>
                      void saveSettings({
                        preferredEnglishVoiceURI: e.target.value || undefined,
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl bg-white border-2 border-slate-200 text-xs font-bold text-[#27324A] focus:border-sky-400 focus:outline-none"
                  >
                    <option value="">
                      Auto (Best en-IN) — {activeEnglishVoiceName || "Default"}
                    </option>
                    {englishVoices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {v.isIndianEnglish ? "🇮🇳 " : ""}
                        {v.name} ({v.lang})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-2.5 print:hidden">
            <ToyButton variant="sun" size="sm" onClick={() => window.print()}>
              <Printer className="w-4 h-4" />
              {medium === "gu" ? "પ્રગતિ રિપોર્ટ પ્રિન્ટ" : "Print Report"}
            </ToyButton>
            <ToyButton variant="primary" size="sm" onClick={() => void handleExport()}>
              <Download className="w-4 h-4" />
              {labels.exportBackup}
            </ToyButton>
            <ToyButton variant="white" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload className="w-4 h-4" />
              {labels.importBackup}
            </ToyButton>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => void handleImport(e)}
            />
            <ToyButton variant="danger" size="sm" onClick={() => void handleReset()}>
              <Trash2 className="w-4 h-4" />
              {labels.resetData}
            </ToyButton>
          </div>
        </BubbleCard>
      </div>

      {/* Recent Activity Log */}
      <BubbleCard className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#27324A]">
          {labels.recentActivity}
        </h2>
        {activities.length === 0 ? (
          <p className="text-sm font-semibold text-slate-500 py-4">{labels.noActivityYet}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {activities.slice(0, 12).map((act) => (
              <div key={act.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#27324A] truncate">{act.title}</p>
                  <p className="text-xs font-semibold text-slate-400">
                    {labels.worlds[act.module].title} · {formatRelativeDate(act.timestamp, medium)}
                  </p>
                </div>
                {act.starsEarned > 0 && (
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-display font-bold">
                    +{formatNumber(act.starsEarned, medium)} ⭐
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </BubbleCard>
    </div>
  );
}
