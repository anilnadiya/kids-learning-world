"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  CVC_WORDS,
  ENGLISH_ALPHABET,
  ENGLISH_VOCAB,
  SIMPLE_SENTENCES,
  type EnglishLetter,
} from "@/data/english";
import { STD1_EN_OPPOSITES, STD1_RHYMES, STD1_SIGHT_WORDS } from "@/data/std1";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { AudioButton, SpeechControls } from "@/components/ui/AudioButton";
import { ToyButton } from "@/components/ui/ToyButton";
import { TracingCanvas } from "@/components/tracing/TracingCanvas";

type TabId = "alphabet" | "phonics" | "cursive" | "vowels" | "cvc" | "vocab" | "sentences" | "std1";

export default function EnglishPage() {
  const { medium, speak, sfx, completeItem, isItemCompleted } = useApp();
  const labels = t(medium);

  const [tab, setTab] = useState<TabId>("alphabet");
  const [selected, setSelected] = useState<EnglishLetter>(ENGLISH_ALPHABET[0]);
  const [quizRound, setQuizRound] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const quizTarget = ENGLISH_ALPHABET[(quizRound * 5 + 2) % ENGLISH_ALPHABET.length];
  const quizChoices = [
    quizTarget,
    ENGLISH_ALPHABET[(quizRound * 5 + 7) % ENGLISH_ALPHABET.length],
    ENGLISH_ALPHABET[(quizRound * 5 + 13) % ENGLISH_ALPHABET.length],
    ENGLISH_ALPHABET[(quizRound * 5 + 19) % ENGLISH_ALPHABET.length],
  ].sort((a, b) => a.upper.localeCompare(b.upper));

  const tabItems: TabItem<TabId>[] = [
    { id: "alphabet", label: medium === "gu" ? "A–Z અક્ષરો" : "A–Z", emoji: "🔤" },
    { id: "phonics", label: medium === "gu" ? "ઉચ્ચાર" : "Phonics", emoji: "🔊" },
    { id: "cursive", label: medium === "gu" ? "કર્સિવ" : "Cursive", emoji: "✍️" },
    { id: "vowels", label: medium === "gu" ? "સ્વર & વ્યંજન" : "Vowels", emoji: "✨" },
    { id: "cvc", label: medium === "gu" ? "CVC શબ્દો" : "CVC Words", emoji: "🐱" },
    { id: "vocab", label: medium === "gu" ? "શબ્દભંડોળ" : "Vocabulary", emoji: "📖" },
    { id: "sentences", label: medium === "gu" ? "વાક્યો" : "Sentences", emoji: "💬" },
    { id: "std1", label: medium === "gu" ? "ધોરણ ૧" : "Std 1", emoji: "🎓" },
  ];

  const markLetter = (letter: EnglishLetter, cat = "alphabet") => {
    void completeItem({
      module: "english",
      category: cat,
      itemId: `en-${cat}-${letter.id}`,
      title: `${letter.upper} for ${letter.word}`,
      starsReward: 1,
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.english.title}
        subtitle={labels.worlds.english.sub}
        emoji="🔤"
        accentClass="from-sky-400 to-blue-500"
      />

      <Tabs items={tabItems} activeId={tab} onChange={setTab} />

      {/* A-Z Explorer */}
      {tab === "alphabet" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 grid grid-cols-4 sm:grid-cols-6 gap-2.5">
            {ENGLISH_ALPHABET.map((item) => {
              const active = selected.id === item.id;
              const done = isItemCompleted("english", `en-alphabet-${item.id}`);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    sfx("pop");
                    speak(`${item.upper} for ${item.word}`, "en");
                  }}
                  className={cn(
                    "relative aspect-square rounded-2xl border-2 border-b-4 flex flex-col items-center justify-center font-display font-bold cursor-pointer transition-all",
                    active
                      ? "bg-sky-500 text-white border-sky-600 border-b-sky-700 scale-105 shadow-md"
                      : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-sky-50"
                  )}
                >
                  <span className="text-2xl sm:text-3xl leading-none">{item.upper}</span>
                  <span className={cn("text-xs", active ? "text-sky-100" : "text-slate-400")}>
                    {item.lower}
                  </span>
                  {done && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 absolute top-1 right-1" />
                  )}
                </button>
              );
            })}
          </div>

          <BubbleCard tone="sky" className="lg:col-span-2 flex flex-col items-center text-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-3">
                <span
                  className="font-display text-7xl font-bold leading-none"
                  style={{ color: selected.color }}
                >
                  {selected.upper}
                </span>
                <span className="font-display text-6xl font-bold text-slate-400 leading-none">
                  {selected.lower}
                </span>
              </div>
              {selected.isVowel && (
                <span className="inline-block px-3 py-0.5 rounded-full bg-pink-100 text-pink-700 text-xs font-display font-bold">
                  {medium === "gu" ? "Vowel (સ્વર)" : "Vowel"}
                </span>
              )}
            </div>

            <div className="text-7xl leading-none">{selected.emoji}</div>

            <div className="space-y-1">
              <h2 className="font-display text-3xl font-bold text-[#27324A]">{selected.word}</h2>
              {medium === "gu" && (
                <p className="text-base font-bold text-slate-500 font-gujarati">{selected.wordGu}</p>
              )}
              <p className="text-sm font-semibold text-sky-700">{selected.sentence}</p>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 w-full">
              <SpeechControls
                text={`${selected.upper}. ${selected.soundCue}. ${selected.sentence}`}
                lang="en-IN"
                clipKey={`en-alpha-${selected.id}`}
              />
              <ToyButton
                variant={isItemCompleted("english", `en-alphabet-${selected.id}`) ? "sun" : "meadow"}
                onClick={() => markLetter(selected, "alphabet")}
              >
                <Sparkles className="w-4 h-4" />
                {isItemCompleted("english", `en-alphabet-${selected.id}`)
                  ? labels.learned
                  : labels.markLearned}
              </ToyButton>
            </div>
          </BubbleCard>
        </div>
      )}

      {/* Phonics */}
      {tab === "phonics" && (
        <div className="space-y-5">
          {/* Interactive Sound Finder Mini-Quiz */}
          <BubbleCard tone="sun" className="text-center space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#27324A]">
              🎧 {medium === "gu" ? "અવાજ સાંભળીને અક્ષર શોધો!" : "Listen & Find the Letter!"}
            </h2>
            <SpeechControls
              text={quizTarget.soundCue}
              lang="en-IN"
              clipKey={`en-phonics-${quizTarget.id}`}
            />
            <div className="flex items-center justify-center gap-3 flex-wrap pt-1">
              {quizChoices.map((ch) => {
                const isTarget = ch.id === quizTarget.id;
                const isPicked = quizPicked === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      if (quizPicked === quizTarget.id) return;
                      setQuizPicked(ch.id);
                      if (isTarget) {
                        sfx("success");
                        void completeItem({
                          module: "english",
                          category: "phonics-quiz",
                          itemId: `en-pq-${ch.id}`,
                          title: `Phonics Match: ${ch.upper}`,
                          starsReward: 1,
                        });
                        window.setTimeout(() => {
                          setQuizPicked(null);
                          setQuizRound((r) => r + 1);
                        }, 900);
                      } else {
                        sfx("wrong");
                      }
                    }}
                    className={cn(
                      "w-18 h-18 rounded-2xl border-2 border-b-[5px] font-display text-3xl font-bold cursor-pointer transition-all",
                      quizPicked && isTarget && "bg-emerald-100 border-emerald-400 text-emerald-800 scale-105",
                      isPicked && !isTarget && "bg-rose-100 border-rose-400 text-rose-700",
                      !isPicked && !(quizPicked === quizTarget.id && isTarget) && "bg-white border-amber-300 text-[#27324A] hover:-translate-y-0.5"
                    )}
                  >
                    {ch.upper}
                  </button>
                );
              })}
            </div>
          </BubbleCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGLISH_ALPHABET.map((item) => (
              <BubbleCard
                key={item.id}
                interactive
                onClick={() => {
                  sfx("pop");
                  speak(item.soundCue, "en");
                  void completeItem({
                    module: "english",
                    category: "phonics",
                    itemId: `en-phonics-${item.id}`,
                    title: `Phonics: ${item.upper}`,
                    silentIfAlreadyDone: true,
                  });
                }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center font-display text-3xl font-bold text-white shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  {item.upper}{item.lower}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold text-[#27324A] flex items-center gap-2">
                    <span>{item.emoji}</span>
                    <span>{item.word}</span>
                  </p>
                  <p className="text-xs font-bold text-sky-700">{item.phonics}</p>
                  <p className="text-xs font-semibold text-slate-500">{item.soundCue}</p>
                </div>
                <AudioButton text={item.soundCue} lang="en" />
              </BubbleCard>
            ))}
          </div>
        </div>
      )}

      {/* Cursive Writing A-Z */}
      {tab === "cursive" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {ENGLISH_ALPHABET.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelected(item);
                  sfx("click");
                }}
                className={cn(
                  "shrink-0 w-12 h-12 rounded-2xl font-cursive text-2xl font-bold border-2 cursor-pointer transition-all",
                  selected.id === item.id
                    ? "bg-pink-500 text-white border-pink-600 scale-105"
                    : "bg-white text-[#27324A] border-slate-200 hover:bg-pink-50"
                )}
              >
                {item.upper}
              </button>
            ))}
          </div>

          <BubbleCard className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={labels.prev}
                  onClick={() => {
                    const idx = ENGLISH_ALPHABET.findIndex((l) => l.id === selected.id);
                    setSelected(ENGLISH_ALPHABET[(idx - 1 + ENGLISH_ALPHABET.length) % ENGLISH_ALPHABET.length]);
                    sfx("click");
                  }}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-pink-100 text-[#27324A] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-cursive text-4xl font-bold text-pink-600 px-1">
                  {selected.upper} {selected.lower}
                </span>
                <button
                  type="button"
                  aria-label={labels.next}
                  onClick={() => {
                    const idx = ENGLISH_ALPHABET.findIndex((l) => l.id === selected.id);
                    setSelected(ENGLISH_ALPHABET[(idx + 1) % ENGLISH_ALPHABET.length]);
                    sfx("click");
                  }}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-pink-100 text-[#27324A] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="font-display font-bold text-slate-600">
                  {selected.emoji} {selected.word}
                </span>
              </div>
              <AudioButton text={`${selected.upper}, ${selected.word}`} lang="en" label={labels.listen} />
            </div>
            <TracingCanvas
              guideText={`${selected.upper} ${selected.lower}`}
              cursive
              completed={isItemCompleted("english", `en-cursive-${selected.id}`)}
              onComplete={() => markLetter(selected, "cursive")}
            />
          </BubbleCard>
        </div>
      )}

      {/* Vowels & Consonants */}
      {tab === "vowels" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <BubbleCard tone="berry" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-pink-700">
              ✨ {medium === "gu" ? "સ્વર (Vowels — 5)" : "Vowels (5)"}
            </h2>
            <div className="grid grid-cols-5 gap-2.5">
              {ENGLISH_ALPHABET.filter((l) => l.isVowel).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    sfx("pop");
                    speak(`${v.upper}. ${v.word}`, "en");
                  }}
                  className="aspect-square rounded-2xl bg-white border-2 border-pink-300 border-b-4 border-b-pink-400 flex flex-col items-center justify-center cursor-pointer hover:-translate-y-1 transition-transform"
                >
                  <span className="font-display text-3xl font-bold text-pink-600">{v.upper}</span>
                  <span className="text-lg">{v.emoji}</span>
                </button>
              ))}
            </div>
          </BubbleCard>

          <BubbleCard tone="sky" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-sky-700">
              🔤 {medium === "gu" ? "વ્યંજન (Consonants — 21)" : "Consonants (21)"}
            </h2>
            <div className="grid grid-cols-7 gap-2">
              {ENGLISH_ALPHABET.filter((l) => !l.isVowel).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    sfx("pop");
                    speak(`${c.upper}. ${c.word}`, "en");
                  }}
                  className="aspect-square rounded-xl bg-white border-2 border-sky-200 border-b-4 border-b-sky-300 font-display text-xl font-bold text-sky-800 cursor-pointer hover:-translate-y-0.5 transition-transform"
                >
                  {c.upper}
                </button>
              ))}
            </div>
          </BubbleCard>
        </div>
      )}

      {/* CVC Words */}
      {tab === "cvc" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CVC_WORDS.map((w) => (
            <BubbleCard
              key={w.id}
              interactive
              onClick={() => {
                sfx("pop");
                speak(w.sound, "en");
                void completeItem({
                  module: "english",
                  category: "cvc",
                  itemId: `en-cvc-${w.id}`,
                  title: w.word,
                  silentIfAlreadyDone: true,
                });
              }}
              className="text-center space-y-2"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-display font-bold">
                {w.family}
              </span>
              <div className="text-5xl leading-none">{w.emoji}</div>
              <div className="font-display text-2xl font-bold tracking-widest text-[#27324A]">
                {w.word}
              </div>
              {medium === "gu" && (
                <p className="text-xs font-bold text-slate-500 font-gujarati">{w.gu}</p>
              )}
            </BubbleCard>
          ))}
        </div>
      )}

      {/* Vocabulary */}
      {tab === "vocab" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {ENGLISH_VOCAB.map((v) => (
            <BubbleCard
              key={v.id}
              interactive
              onClick={() => {
                sfx("pop");
                speak(v.word, "en");
                void completeItem({
                  module: "english",
                  category: "vocab",
                  itemId: `en-${v.id}`,
                  title: v.word,
                  silentIfAlreadyDone: true,
                });
              }}
              className="text-center space-y-1.5"
            >
              <div className="text-5xl leading-none">{v.emoji}</div>
              <div className="font-display text-xl font-bold text-[#27324A]">{v.word}</div>
              {medium === "gu" && (
                <div className="text-sm font-bold text-sky-700 font-gujarati">{v.gu}</div>
              )}
              <span className="inline-block text-[11px] font-bold text-slate-400">{v.category}</span>
            </BubbleCard>
          ))}
        </div>
      )}

      {/* Simple Sentences */}
      {tab === "sentences" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIMPLE_SENTENCES.map((s) => (
            <BubbleCard key={s.id} className="flex items-center gap-4">
              <span className="text-5xl shrink-0">{s.emoji}</span>
              <div className="flex-1 min-w-0 space-y-1">
                <p className="font-display text-xl font-bold text-[#27324A]">{s.text.en}</p>
                {medium === "gu" && (
                  <p className="text-sm font-bold text-slate-500 font-gujarati">{s.text.gu}</p>
                )}
              </div>
                <SpeechControls
                  compact
                  text={s.text.en}
                  lang="en-IN"
                  clipKey={`en-sentence-${s.id}`}
                  onAfterPlay={() => {
                    void completeItem({
                      module: "english",
                      category: "sentences",
                      itemId: `en-${s.id}`,
                      title: s.text.en,
                      silentIfAlreadyDone: true,
                    });
                  }}
                />
            </BubbleCard>
          ))}
        </div>
      )}

      {/* Standard 1 English Pack: Sight Words, Opposites & Rhyming Families */}
      {tab === "std1" && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              👀 Sight Words
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STD1_SIGHT_WORDS.map((item) => (
                <BubbleCard key={item.id} className="flex flex-col justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl shrink-0">{item.emoji}</span>
                    <div>
                      <p className="font-display text-2xl font-bold text-sky-700">{item.word}</p>
                      <p className="text-xs font-semibold text-slate-600">{item.sentence}</p>
                    </div>
                  </div>
                  <SpeechControls
                    compact
                    text={`${item.word}. ${item.sentence}`}
                    lang="en-IN"
                    clipKey={`en-${item.id}`}
                    onAfterPlay={() => {
                      void completeItem({
                        module: "english",
                        category: "std1-sight",
                        itemId: item.id,
                        title: `Sight word: ${item.word}`,
                        silentIfAlreadyDone: true,
                      });
                    }}
                  />
                </BubbleCard>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              ↔️ Opposites
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STD1_EN_OPPOSITES.map((p) => (
                <BubbleCard
                  key={p.id}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(`${p.left}, opposite is ${p.right}`, "en-IN");
                  }}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-4xl">{p.leftEmoji}</span>
                    <span className="font-display text-xl font-bold text-[#27324A]">{p.left}</span>
                  </div>
                  <span className="font-display font-bold text-sky-400 text-xl">↔</span>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xl font-bold text-pink-600">{p.right}</span>
                    <span className="text-4xl">{p.rightEmoji}</span>
                  </div>
                </BubbleCard>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              🎵 Rhyming Words
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STD1_RHYMES.map((fam) => (
                <BubbleCard
                  key={fam.id}
                  interactive
                  onClick={() => {
                    sfx("pop");
                    speak(fam.words.join(", "), "en-IN");
                  }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="px-3 py-1 rounded-full text-white font-display font-bold text-sm"
                      style={{ backgroundColor: fam.color }}
                    >
                      {fam.sound} family
                    </span>
                    <span className="text-3xl">{fam.emoji}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {fam.words.map((w) => (
                      <span
                        key={w}
                        className="px-3 py-1 rounded-xl bg-slate-100 font-display font-bold text-[#27324A]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </BubbleCard>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
