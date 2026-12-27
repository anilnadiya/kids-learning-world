"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { cn, formatNumber, shuffle } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ToyButton } from "@/components/ui/ToyButton";
import { AudioButton } from "@/components/ui/AudioButton";

interface QuizQuestion {
  prompt: { en: string; gu: string };
  emoji: string;
  answer: { en: string; gu: string };
  options: { en: string; gu: string }[];
}

const QUIZ_BANK: QuizQuestion[] = [
  {
    prompt: { en: "Which fruit is called the King of Fruits?", gu: "કયું ફળ ફળોનો રાજા કહેવાય છે?" },
    emoji: "👑",
    answer: { en: "Mango", gu: "કેરી" },
    options: [
      { en: "Mango", gu: "કેરી" },
      { en: "Potato", gu: "બટાકું" },
      { en: "Carrot", gu: "ગાજર" },
      { en: "Onion", gu: "ડુંગળી" },
    ],
  },
  {
    prompt: { en: "How many sides does a triangle have?", gu: "ત્રિકોણને કેટલી બાજુઓ હોય છે?" },
    emoji: "🔺",
    answer: { en: "3", gu: "૩" },
    options: [
      { en: "2", gu: "૨" },
      { en: "3", gu: "૩" },
      { en: "4", gu: "૪" },
      { en: "5", gu: "૫" },
    ],
  },
  {
    prompt: { en: "Which is the national bird of India?", gu: "ભારતનું રાષ્ટ્રીય પક્ષી કયું છે?" },
    emoji: "🇮🇳",
    answer: { en: "Peacock", gu: "મોર" },
    options: [
      { en: "Peacock", gu: "મોર" },
      { en: "Duck", gu: "બતક" },
      { en: "Owl", gu: "ઘુવડ" },
      { en: "Crow", gu: "કાગડો" },
    ],
  },
  {
    prompt: { en: "What is 3 + 4?", gu: "૩ + ૪ કેટલા થાય?" },
    emoji: "🧮",
    answer: { en: "7", gu: "૭" },
    options: [
      { en: "5", gu: "૫" },
      { en: "6", gu: "૬" },
      { en: "7", gu: "૭" },
      { en: "8", gu: "૮" },
    ],
  },
  {
    prompt: { en: "Which letter is a vowel?", gu: "નીચેમાંથી કયો અંગ્રેજી સ્વર છે?" },
    emoji: "🔤",
    answer: { en: "E", gu: "E" },
    options: [
      { en: "B", gu: "B" },
      { en: "E", gu: "E" },
      { en: "M", gu: "M" },
      { en: "T", gu: "T" },
    ],
  },
  {
    prompt: { en: "Which season brings rain and rainbows?", gu: "કઈ ઋતુમાં વરસાદ અને મેઘધનુષ દેખાય છે?" },
    emoji: "🌈",
    answer: { en: "Monsoon", gu: "ચોમાસું" },
    options: [
      { en: "Summer", gu: "ઉનાળો" },
      { en: "Winter", gu: "શિયાળો" },
      { en: "Monsoon", gu: "ચોમાસું" },
      { en: "Spring", gu: "વસંત" },
    ],
  },
];

export function QuizGame() {
  const { medium, sfx, completeItem } = useApp();
  const labels = t(medium);

  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    void seed;
    return shuffle(QUIZ_BANK).map((q) => ({
      ...q,
      options: shuffle(q.options),
    }));
  }, [seed]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  const handleSelect = (optEn: string) => {
    if (picked) return;
    setPicked(optEn);
    const correct = optEn === q.answer.en;
    if (correct) {
      sfx("success");
      setScore((s) => s + 1);
    } else {
      sfx("wrong");
    }

    window.setTimeout(() => {
      if (idx + 1 >= questions.length) {
        setDone(true);
        const pct = Math.round(((score + (correct ? 1 : 0)) / questions.length) * 100);
        void completeItem({
          module: "games",
          category: "quiz",
          itemId: "fun-quiz",
          title: medium === "gu" ? "મજેદાર ક્વિઝ" : "Star Quiz",
          score: pct,
          starsReward: 3,
        });
      } else {
        setIdx((i) => i + 1);
        setPicked(null);
      }
    }, 900);
  };

  const restart = () => {
    sfx("click");
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <BubbleCard tone="sun" className="text-center py-8 space-y-4">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
        <h3 className="font-display text-3xl font-bold text-[#27324A]">{labels.greatJob}</h3>
        <p className="font-display text-xl font-bold text-amber-700">
          {labels.score}: {formatNumber(score, medium)} / {formatNumber(questions.length, medium)}
        </p>
        <ToyButton variant="sun" size="lg" onClick={restart}>
          <RotateCcw className="w-5 h-5" />
          {labels.playAgain}
        </ToyButton>
      </BubbleCard>
    );
  }

  return (
    <BubbleCard className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 font-display font-bold text-sm">
          {formatNumber(idx + 1, medium)} / {formatNumber(questions.length, medium)}
        </span>
        <span className="font-display font-bold text-amber-600">
          ⭐ {formatNumber(score, medium)}
        </span>
      </div>

      <div className="text-center space-y-3">
        <div className="text-6xl leading-none">{q.emoji}</div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#27324A]">
          {q.prompt[medium]}
        </h3>
        <AudioButton text={q.prompt[medium]} lang={medium} fallbackText={q.prompt.en} label={labels.listen} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
        {q.options.map((opt) => {
          const isTarget = opt.en === q.answer.en;
          const isPicked = picked === opt.en;
          return (
            <button
              key={opt.en}
              type="button"
              onClick={() => handleSelect(opt.en)}
              className={cn(
                "min-h-[60px] px-5 py-3 rounded-2xl border-2 border-b-4 font-display text-lg font-bold transition-all cursor-pointer",
                !picked && "bg-white border-slate-200 border-b-slate-300 hover:bg-violet-50 hover:-translate-y-0.5",
                picked && isTarget && "bg-emerald-100 border-emerald-400 border-b-emerald-500 text-emerald-900",
                picked && isPicked && !isTarget && "bg-rose-100 border-rose-400 border-b-rose-500 text-rose-900",
                picked && !isTarget && !isPicked && "bg-white border-slate-200 opacity-55"
              )}
            >
              {opt[medium]}
            </button>
          );
        })}
      </div>
    </BubbleCard>
  );
}
