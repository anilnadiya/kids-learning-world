"use client";

import React, { useState } from "react";
import { CheckCircle2, Info, Sparkles } from "lucide-react";
import {
  GUJARATI_CONSONANTS,
  GUJARATI_NUMBERS_20,
  GUJARATI_READING,
  GUJARATI_VOCAB,
  GUJARATI_VOWELS,
  type GujaratiLetter,
} from "@/data/gujarati";
import { BARAKHADI_CONSONANTS, buildBarakhadiRow } from "@/data/barakhadi";
import { STD1_GU_JODAKSHAR, STD1_GU_OPPOSITES, STD1_GU_SYNONYMS } from "@/data/std1";
import { numberToEnglishWord, numberToGujaratiWord } from "@/data/math";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn, toGujaratiDigits } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { AudioButton } from "@/components/ui/AudioButton";
import { ToyButton } from "@/components/ui/ToyButton";
import { TracingCanvas } from "@/components/tracing/TracingCanvas";

type GuTab = "swar" | "vyanjan" | "barakhadi" | "numbers" | "writing" | "vocab" | "reading" | "std1";

export default function GujaratiPage() {
  const { medium, speak, sfx, completeItem, isItemCompleted, hasGujaratiVoice } = useApp();
  const labels = t(medium);

  const [tab, setTab] = useState<GuTab>("swar");
  const [selected, setSelected] = useState<GujaratiLetter>(GUJARATI_VOWELS[0]);
  const [showHundred, setShowHundred] = useState(false);
  const [baraIdx, setBaraIdx] = useState(0);

  const tabItems: TabItem<GuTab>[] = [
    { id: "swar", label: "સ્વર (Vowels)", emoji: "અ" },
    { id: "vyanjan", label: "વ્યંજન (Consonants)", emoji: "ક" },
    { id: "barakhadi", label: "બારાખડી", emoji: "કા" },
    { id: "numbers", label: "અંક (0–100)", emoji: "૧" },
    { id: "writing", label: medium === "gu" ? "લખવાનું" : "Writing", emoji: "✍️" },
    { id: "vocab", label: medium === "gu" ? "શબ્દો" : "Vocabulary", emoji: "🌸" },
    { id: "reading", label: medium === "gu" ? "વાંચન" : "Reading", emoji: "📖" },
    { id: "std1", label: medium === "gu" ? "ધોરણ ૧" : "Std 1", emoji: "🎓" },
  ];

  const renderAlphabetGrid = (list: GujaratiLetter[], category: string) => (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <div className="lg:col-span-3 grid grid-cols-4 sm:grid-cols-6 gap-2.5">
        {list.map((item) => {
          const active = selected.id === item.id;
          const done = isItemCompleted("gujarati", `gu-${item.id}`);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelected(item);
                sfx("pop");
                speak(`${item.char} થી ${item.word}`, "gu", `${item.transliteration}, ${item.meaningEn}`);
              }}
              className={cn(
                "relative aspect-square rounded-2xl border-2 border-b-4 flex flex-col items-center justify-center cursor-pointer transition-all",
                active
                  ? "bg-pink-500 text-white border-pink-600 border-b-pink-700 scale-105 shadow-md"
                  : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-pink-50"
              )}
            >
              <span className="font-gujarati text-3xl font-bold leading-none">{item.char}</span>
              <span className={cn("text-[10px] font-bold mt-1", active ? "text-pink-100" : "text-slate-400")}>
                {item.transliteration}
              </span>
              {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 absolute top-1 right-1" />}
            </button>
          );
        })}
      </div>

      <BubbleCard tone="berry" className="lg:col-span-2 flex flex-col items-center text-center justify-between gap-4">
        <span
          className="font-gujarati text-8xl font-bold leading-none"
          style={{ color: selected.color }}
        >
          {selected.char}
        </span>
        <div className="text-6xl leading-none">{selected.emoji}</div>
        <div className="space-y-1">
          <h2 className="font-gujarati text-3xl font-bold text-[#27324A]">{selected.word}</h2>
          <p className="text-sm font-bold text-pink-700">
            {selected.transliteration} · {selected.meaningEn}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <AudioButton
            text={`${selected.char} થી ${selected.word}`}
            lang="gu"
            fallbackText={`${selected.transliteration} for ${selected.meaningEn}`}
            label={labels.listen}
            size="md"
          />
          <ToyButton
            variant={isItemCompleted("gujarati", `gu-${selected.id}`) ? "sun" : "meadow"}
            onClick={() =>
              void completeItem({
                module: "gujarati",
                category,
                itemId: `gu-${selected.id}`,
                title: `${selected.char} - ${selected.word}`,
                starsReward: 1,
              })
            }
          >
            <Sparkles className="w-4 h-4" />
            {isItemCompleted("gujarati", `gu-${selected.id}`) ? labels.learned : labels.markLearned}
          </ToyButton>
        </div>
      </BubbleCard>
    </div>
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.gujarati.title}
        subtitle={labels.worlds.gujarati.sub}
        emoji="અ"
        accentClass="from-pink-400 to-rose-500"
      />

      {!hasGujaratiVoice && (
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-800">
          <Info className="w-4 h-4 shrink-0" />
          <span>{labels.speechFallbackNotice}</span>
        </div>
      )}

      <Tabs
        items={tabItems}
        activeId={tab}
        onChange={(id) => {
          setTab(id);
          if (id === "swar") setSelected(GUJARATI_VOWELS[0]);
          if (id === "vyanjan") setSelected(GUJARATI_CONSONANTS[0]);
        }}
      />

      {tab === "swar" && renderAlphabetGrid(GUJARATI_VOWELS, "swar")}
      {tab === "vyanjan" && renderAlphabetGrid(GUJARATI_CONSONANTS, "vyanjan")}

      {tab === "barakhadi" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {BARAKHADI_CONSONANTS.map((c, idx) => (
              <button
                key={c.char}
                type="button"
                onClick={() => {
                  sfx("click");
                  setBaraIdx(idx);
                }}
                className={cn(
                  "shrink-0 w-12 h-12 rounded-2xl font-gujarati text-2xl font-bold border-2 border-b-4 cursor-pointer transition-all",
                  baraIdx === idx
                    ? "bg-pink-500 text-white border-pink-600 border-b-pink-700 scale-105"
                    : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-pink-50"
                )}
              >
                {c.char}
              </button>
            ))}
          </div>

          <BubbleCard tone="berry" className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#27324A]">
                  <span className="font-gujarati text-pink-600">
                    {BARAKHADI_CONSONANTS[baraIdx].char}
                  </span>{" "}
                  — {medium === "gu" ? "બારાખડી (૧૨ માત્રાઓ)" : "Barakhadi (12 Vowel Sounds)"}
                </h2>
                <p className="text-xs font-bold text-slate-500">
                  {medium === "gu"
                    ? "સાંભળવા માટે કોઈપણ અક્ષર પર ટેપ કરો!"
                    : "Tap any letter card to hear how it sounds!"}
                </p>
              </div>
              <ToyButton
                variant="meadow"
                size="sm"
                onClick={() =>
                  void completeItem({
                    module: "gujarati",
                    category: "barakhadi",
                    itemId: `gu-bara-${BARAKHADI_CONSONANTS[baraIdx].char}`,
                    title: `Barakhadi: ${BARAKHADI_CONSONANTS[baraIdx].char}`,
                    starsReward: 2,
                  })
                }
              >
                <Sparkles className="w-4 h-4" />
                {isItemCompleted("gujarati", `gu-bara-${BARAKHADI_CONSONANTS[baraIdx].char}`)
                  ? labels.learned
                  : labels.markLearned}
              </ToyButton>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {buildBarakhadiRow(BARAKHADI_CONSONANTS[baraIdx]).map((cell) => (
                <button
                  key={cell.combined}
                  type="button"
                  onClick={() => {
                    sfx("pop");
                    speak(cell.combined, "gu", cell.translit);
                  }}
                  className="rounded-2xl bg-white border-2 border-slate-200 border-b-4 border-b-slate-300 py-4 px-2 flex flex-col items-center hover:-translate-y-0.5 hover:bg-pink-50 cursor-pointer transition-all"
                >
                  <span
                    className="font-gujarati text-4xl font-bold leading-none"
                    style={{ color: cell.color }}
                  >
                    {cell.combined}
                  </span>
                  <span className="text-xs font-display font-bold text-slate-500 mt-1.5">
                    {cell.translit}
                  </span>
                  <span className="text-[10px] font-gujarati font-bold text-slate-400">
                    ({cell.matraLabel})
                  </span>
                </button>
              ))}
            </div>
          </BubbleCard>
        </div>
      )}

      {tab === "numbers" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ToyButton
              variant={!showHundred ? "berry" : "white"}
              size="sm"
              onClick={() => setShowHundred(false)}
            >
              ૦–૨૦ ({medium === "gu" ? "શબ્દો સાથે" : "With Words"})
            </ToyButton>
            <ToyButton
              variant={showHundred ? "berry" : "white"}
              size="sm"
              onClick={() => setShowHundred(true)}
            >
              ૧–૧૦૦ ({medium === "gu" ? "ચાર્ટ" : "Full Chart"})
            </ToyButton>
          </div>

          {!showHundred ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {GUJARATI_NUMBERS_20.map((num) => (
                <BubbleCard
                  key={num.value}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(num.wordGu, "gu", num.wordEn);
                    void completeItem({
                      module: "gujarati",
                      category: "numbers",
                      itemId: `gu-num-${num.value}`,
                      title: `${num.guDigit} (${num.wordGu})`,
                      silentIfAlreadyDone: true,
                    });
                  }}
                  className="text-center py-4 px-2 space-y-1"
                >
                  <div className="font-gujarati text-4xl font-bold text-pink-600">{num.guDigit}</div>
                  <div className="font-gujarati text-base font-bold text-[#27324A]">{num.wordGu}</div>
                  <div className="text-[11px] font-bold text-slate-400">
                    {num.value} · {num.wordEn}
                  </div>
                </BubbleCard>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    sfx("pop");
                    speak(numberToGujaratiWord(n), "gu", numberToEnglishWord(n));
                  }}
                  className="aspect-square rounded-2xl bg-white border-2 border-pink-200 border-b-4 border-b-pink-300 flex flex-col items-center justify-center hover:bg-pink-50 cursor-pointer transition-all"
                >
                  <span className="font-gujarati text-xl font-bold text-pink-600 leading-none">
                    {toGujaratiDigits(n)}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5">{n}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "writing" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {[...GUJARATI_VOWELS, ...GUJARATI_CONSONANTS.slice(0, 14)].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelected(item);
                  sfx("click");
                }}
                className={cn(
                  "shrink-0 w-12 h-12 rounded-2xl font-gujarati text-2xl font-bold border-2 cursor-pointer transition-all",
                  selected.id === item.id
                    ? "bg-pink-500 text-white border-pink-600 scale-105"
                    : "bg-white text-[#27324A] border-slate-200 hover:bg-pink-50"
                )}
              >
                {item.char}
              </button>
            ))}
          </div>

          <BubbleCard className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-gujarati text-4xl font-bold text-pink-600">
                  {selected.char}
                </span>
                <span className="font-gujarati font-bold text-slate-600">
                  {selected.emoji} {selected.word} ({selected.meaningEn})
                </span>
              </div>
              <AudioButton
                text={`${selected.char} થી ${selected.word}`}
                lang="gu"
                fallbackText={selected.meaningEn}
                label={labels.listen}
              />
            </div>
            <TracingCanvas
              guideText={selected.char}
              gujarati
              completed={isItemCompleted("gujarati", `gu-trace-${selected.id}`)}
              onComplete={() =>
                void completeItem({
                  module: "gujarati",
                  category: "writing",
                  itemId: `gu-trace-${selected.id}`,
                  title: `Trace ${selected.char}`,
                  starsReward: 2,
                })
              }
            />
          </BubbleCard>
        </div>
      )}

      {tab === "vocab" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {GUJARATI_VOCAB.map((v) => (
            <BubbleCard
              key={v.id}
              interactive
              onClick={() => {
                sfx("pop");
                speak(v.gu, "gu", v.en);
                void completeItem({
                  module: "gujarati",
                  category: "vocab",
                  itemId: `gu-${v.id}`,
                  title: v.gu,
                  silentIfAlreadyDone: true,
                });
              }}
              className="text-center space-y-1.5"
            >
              <div className="text-5xl">{v.emoji}</div>
              <div className="font-gujarati text-2xl font-bold text-[#27324A]">{v.gu}</div>
              <div className="text-xs font-bold text-pink-600">{v.translit}</div>
              <div className="text-xs font-bold text-slate-500">{v.en}</div>
            </BubbleCard>
          ))}
        </div>
      )}

      {tab === "reading" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GUJARATI_READING.map((r) => (
            <BubbleCard key={r.id} className="flex items-center gap-4">
              <span className="text-5xl shrink-0">{r.emoji}</span>
              <div className="flex-1 min-w-0 space-y-1">
                <p className="font-gujarati text-xl font-bold text-[#27324A]">{r.gu}</p>
                <p className="text-xs font-bold text-pink-600">{r.translit}</p>
                <p className="text-xs font-semibold text-slate-500">{r.en}</p>
              </div>
              <AudioButton text={r.gu} lang="gu" fallbackText={r.en} />
            </BubbleCard>
          ))}
        </div>
      )}

      {tab === "std1" && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              ↔️ વિરોધી શબ્દો (Opposites)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STD1_GU_OPPOSITES.map((p) => (
                <BubbleCard
                  key={p.id}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(`${p.left}, વિરોધી ${p.right}`, "gu");
                  }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">{p.leftEmoji}</span>
                    <span className="font-gujarati text-xl font-bold text-[#27324A]">{p.left}</span>
                  </div>
                  <span className="font-display font-bold text-pink-400 text-xl">↔</span>
                  <div className="flex items-center gap-2">
                    <span className="font-gujarati text-xl font-bold text-pink-600">{p.right}</span>
                    <span className="text-3xl">{p.rightEmoji}</span>
                  </div>
                </BubbleCard>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              ✨ સમાનાર્થી શબ્દો (Synonyms)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {STD1_GU_SYNONYMS.map((s) => (
                <BubbleCard
                  key={s.id}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(`${s.word}, ${s.meaning}`, "gu");
                  }}
                  className="text-center space-y-1.5"
                >
                  <span className="text-4xl">{s.emoji}</span>
                  <p className="font-gujarati text-2xl font-bold text-pink-600">{s.word}</p>
                  <p className="font-gujarati text-sm font-bold text-slate-600">{s.meaning}</p>
                </BubbleCard>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              🔗 જોડાક્ષર શબ્દો (Conjunct Words)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STD1_GU_JODAKSHAR.map((j) => (
                <BubbleCard
                  key={j.id}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(j.word, "gu");
                    void completeItem({
                      module: "gujarati",
                      category: "std1-jodakshar",
                      itemId: j.id,
                      title: `Jodakshar: ${j.word}`,
                      silentIfAlreadyDone: true,
                    });
                  }}
                  className="text-center space-y-1.5"
                >
                  <span className="text-4xl">{j.emoji}</span>
                  <p className="font-gujarati text-2xl font-bold text-[#27324A]">{j.word}</p>
                  <p className="font-gujarati text-xs font-bold text-sky-700">{j.split}</p>
                </BubbleCard>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
