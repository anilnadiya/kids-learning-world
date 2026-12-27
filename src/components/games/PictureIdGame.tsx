"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { GK_CATEGORIES, type GkItem } from "@/data/gk";
import { cn, formatNumber, pickRandom, shuffle } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ToyButton } from "@/components/ui/ToyButton";
import { AudioButton } from "@/components/ui/AudioButton";

const TOTAL_ROUNDS = 6;

interface Question {
  target: GkItem;
  options: GkItem[];
}

function makeQuestions(): Question[] {
  const pool = GK_CATEGORIES.flatMap((c) => c.items);
  const targets = pickRandom(pool, TOTAL_ROUNDS);
  return targets.map((target) => {
    const distractors = pickRandom(
      pool.filter((i) => i.id !== target.id),
      3
    );
    return { target, options: shuffle([target, ...distractors]) };
  });
}

export function PictureIdGame() {
  const { medium, sfx, speak, completeItem } = useApp();
  const labels = t(medium);

  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    void seed;
    return makeQuestions();
  }, [seed]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const q = questions[index];

  const handlePick = (item: GkItem) => {
    if (picked) return;
    setPicked(item.id);
    const correct = item.id === q.target.id;
    if (correct) {
      sfx("success");
      setScore((s) => s + 1);
      speak(q.target[medium], medium);
    } else {
      sfx("wrong");
    }

    window.setTimeout(() => {
      if (index + 1 >= TOTAL_ROUNDS) {
        setFinished(true);
        const finalScore = Math.round(((score + (correct ? 1 : 0)) / TOTAL_ROUNDS) * 100);
        void completeItem({
          module: "games",
          category: "picture-id",
          itemId: "picture-id-game",
          title: medium === "gu" ? "ચિત્ર ઓળખો" : "Picture Finder",
          score: finalScore,
          starsReward: 3,
        });
      } else {
        setIndex((i) => i + 1);
        setPicked(null);
      }
    }, 850);
  };

  const restart = () => {
    sfx("click");
    setSeed((s) => s + 1);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <BubbleCard tone="meadow" className="text-center py-8 space-y-4">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
        <h3 className="font-display text-3xl font-bold text-[#27324A]">{labels.greatJob}</h3>
        <p className="font-display text-xl font-bold text-emerald-700">
          {labels.score}: {formatNumber(score, medium)} / {formatNumber(TOTAL_ROUNDS, medium)}
        </p>
        <ToyButton variant="meadow" size="lg" onClick={restart}>
          <RotateCcw className="w-5 h-5" />
          {labels.playAgain}
        </ToyButton>
      </BubbleCard>
    );
  }

  return (
    <BubbleCard className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-display font-bold text-sm">
          {formatNumber(index + 1, medium)} / {formatNumber(TOTAL_ROUNDS, medium)}
        </span>
        <span className="font-display font-bold text-amber-600">
          ⭐ {formatNumber(score, medium)}
        </span>
      </div>

      <div className="text-center space-y-2">
        <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">
          {medium === "gu" ? "આ ચિત્ર શોધો" : "Tap the picture for"}
        </p>
        <div className="flex items-center justify-center gap-3">
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#27324A]">
            {q.target[medium]}
          </h3>
          <AudioButton text={q.target[medium]} lang={medium} fallbackText={q.target.en} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto">
        {q.options.map((opt) => {
          const isTarget = opt.id === q.target.id;
          const isPicked = picked === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handlePick(opt)}
              className={cn(
                "aspect-square rounded-3xl border-2 border-b-[5px] flex items-center justify-center text-6xl sm:text-7xl transition-all cursor-pointer",
                !picked && "bg-white border-slate-200 border-b-slate-300 hover:-translate-y-1 hover:bg-sky-50",
                picked && isTarget && "bg-emerald-100 border-emerald-400 border-b-emerald-500 scale-105",
                picked && isPicked && !isTarget && "bg-rose-100 border-rose-400 border-b-rose-500",
                picked && !isTarget && !isPicked && "bg-white border-slate-200 opacity-55"
              )}
            >
              {opt.emoji}
            </button>
          );
        })}
      </div>
    </BubbleCard>
  );
}
