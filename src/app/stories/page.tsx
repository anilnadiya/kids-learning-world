"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles, Square, Turtle, Volume2 } from "lucide-react";
import { STORIES_AND_RHYMES, type StoryItem } from "@/data/stories";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ToyButton } from "@/components/ui/ToyButton";

export default function StoriesPage() {
  const { medium, speak, speakSlow, stopSpeech, sfx, completeItem, isItemCompleted } = useApp();
  const labels = t(medium);

  const [filter, setFilter] = useState<"all" | "rhyme" | "story">("all");
  const [selected, setSelected] = useState<StoryItem>(STORIES_AND_RHYMES[0]);
  const [reading, setReading] = useState(false);

  const list = STORIES_AND_RHYMES.filter((item) =>
    filter === "all" ? true : item.kind === filter
  );

  const buildStoryText = (lang: "en" | "gu") =>
    [
      selected.title[lang],
      ...selected.lines.map((l) => l[lang]),
      selected.moral ? selected.moral[lang] : "",
    ]
      .filter(Boolean)
      .join(". ");

  const handleReadAloud = (slow = false) => {
    if (reading && !slow) {
      stopSpeech();
      setReading(false);
      return;
    }
    sfx("pop");
    setReading(true);
    const fullText = buildStoryText(medium);
    const fallback = buildStoryText("en");
    if (slow) {
      speakSlow(fullText, medium === "en" ? "en-IN" : "gu-IN", fallback);
    } else {
      speak(fullText, medium === "en" ? "en-IN" : "gu-IN", fallback);
    }
    window.setTimeout(() => setReading(false), slow ? 18000 : 12000);
  };

  const done = isItemCompleted("gk", `story-${selected.id}`);

  return (
    <div className="space-y-5">
      <PageHeader
        title={medium === "gu" ? "વાર્તાઓ અને બાળગીતો" : "Stories & Rhymes"}
        subtitle={
          medium === "gu"
            ? "સાંભળો, વાંચો અને સારા બોધ શીખો!"
            : "Read aloud, sing along, and discover happy morals!"
        }
        emoji="📚"
        accentClass="from-indigo-400 to-purple-500"
      />

      <div className="flex items-center gap-2 flex-wrap">
        {(
          [
            { id: "all", label: medium === "gu" ? "બધું" : "All", emoji: "✨" },
            { id: "rhyme", label: medium === "gu" ? "બાળગીતો" : "Rhymes", emoji: "🎵" },
            { id: "story", label: medium === "gu" ? "વાર્તાઓ" : "Stories", emoji: "📖" },
          ] as const
        ).map((f) => (
          <ToyButton
            key={f.id}
            variant={filter === f.id ? "grape" : "white"}
            size="sm"
            onClick={() => {
              sfx("click");
              setFilter(f.id);
              const first = STORIES_AND_RHYMES.find((i) =>
                f.id === "all" ? true : i.kind === f.id
              );
              if (first) {
                stopSpeech();
                setReading(false);
                setSelected(first);
              }
            }}
          >
            <span>{f.emoji}</span>
            {f.label}
          </ToyButton>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {list.map((item) => {
            const active = selected.id === item.id;
            const itemDone = isItemCompleted("gk", `story-${item.id}`);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setReading(false);
                  sfx("pop");
                  setSelected(item);
                }}
                className={cn(
                  "rounded-3xl border-2 border-b-[5px] p-4 flex items-center gap-3.5 text-left cursor-pointer transition-all",
                  active
                    ? "bg-white border-indigo-400 border-b-indigo-600 shadow-md scale-[1.01]"
                    : "bg-white/90 border-slate-200 border-b-slate-300 hover:-translate-y-0.5"
                )}
              >
                <span
                  className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center text-3xl border-2"
                  style={{ backgroundColor: item.bg, borderColor: item.border }}
                >
                  {item.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-display font-bold uppercase tracking-wider text-indigo-600">
                    {item.kind === "rhyme"
                      ? medium === "gu" ? "બાળગીત" : "Rhyme"
                      : medium === "gu" ? "વાર્તા" : "Story"}
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#27324A] leading-tight truncate">
                    {item.title[medium]}
                  </h2>
                </div>
                {itemDone && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        <BubbleCard
          className="lg:col-span-3 space-y-5"
          style={{ backgroundColor: selected.bg, borderColor: selected.border }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-5xl">{selected.emoji}</span>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#27324A]">
                  {selected.title[medium]}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <ToyButton
                variant={reading ? "danger" : "primary"}
                size="sm"
                onClick={() => handleReadAloud(false)}
              >
                {reading ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                {reading ? (medium === "gu" ? "બંધ કરો" : "Stop") : labels.listen}
              </ToyButton>
              <ToyButton
                variant="sun"
                size="sm"
                onClick={() => handleReadAloud(true)}
              >
                <Turtle className="w-4 h-4" />
                {medium === "gu" ? "ધીમે" : "Slow"}
              </ToyButton>
            </div>
          </div>

          <div className="space-y-3 bg-white/85 rounded-3xl p-5 border-2 border-white">
            {selected.lines.map((line, i) => (
              <p
                key={i}
                className="font-display text-lg sm:text-xl font-semibold text-[#27324A] leading-relaxed"
              >
                {line[medium]}
              </p>
            ))}
          </div>

          {selected.moral && (
            <div className="rounded-2xl bg-amber-100 border-2 border-amber-300 px-4 py-3 font-display font-bold text-amber-900">
              🌟 {selected.moral[medium]}
            </div>
          )}

          <div className="flex justify-end">
            <ToyButton
              variant={done ? "sun" : "meadow"}
              onClick={() =>
                void completeItem({
                  module: "gk",
                  category: "stories",
                  itemId: `story-${selected.id}`,
                  title: `${selected.emoji} ${selected.title[medium]}`,
                  starsReward: 2,
                })
              }
            >
              <Sparkles className="w-4 h-4" />
              {done ? labels.learned : labels.markLearned}
            </ToyButton>
          </div>
        </BubbleCard>
      </div>
    </div>
  );
}
