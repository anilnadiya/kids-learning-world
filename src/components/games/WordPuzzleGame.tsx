"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { CVC_WORDS } from "@/data/english";
import { cn, formatNumber, pickRandom, shuffle } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { ToyButton } from "@/components/ui/ToyButton";
import { AudioButton } from "@/components/ui/AudioButton";

const ROUND_COUNT = 5;

export function WordPuzzleGame() {
  const { medium, sfx, speak, completeItem } = useApp();
  const labels = t(medium);

  const [seed, setSeed] = useState(0);
  const words = useMemo(() => {
    void seed;
    return pickRandom(CVC_WORDS, ROUND_COUNT);
  }, [seed]);
  const [idx, setIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = words[idx];
  const letters = useMemo(
    () => shuffle(current.word.split("").map((ch, i) => ({ ch, id: `${current.id}-${i}` }))),
    [current]
  );

  const builtWord = pickedIndices.map((i) => letters[i]?.ch ?? "").join("");
  const solved = builtWord === current.word;

  const handleTapLetter = (tileIdx: number) => {
    if (solved || pickedIndices.includes(tileIdx)) return;
    sfx("pop");
    const next = [...pickedIndices, tileIdx];
    setPickedIndices(next);

    if (next.length === current.word.length) {
      const attempt = next.map((i) => letters[i].ch).join("");
      if (attempt === current.word) {
        sfx("success");
        speak(current.sound, "en");
      } else {
        sfx("wrong");
        setWrongFlash(true);
        window.setTimeout(() => {
          setPickedIndices([]);
          setWrongFlash(false);
        }, 650);
      }
    }
  };

  const nextWord = () => {
    sfx("click");
    if (idx + 1 >= words.length) {
      setFinished(true);
      void completeItem({
        module: "games",
        category: "word-puzzle",
        itemId: "cvc-word-puzzle",
        title: medium === "gu" ? "શબ્દ પઝલ" : "Word Puzzle",
        score: 100,
        starsReward: 3,
      });
    } else {
      setIdx((i) => i + 1);
      setPickedIndices([]);
    }
  };

  const restart = () => {
    sfx("click");
    setSeed((s) => s + 1);
    setIdx(0);
    setPickedIndices([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <BubbleCard tone="berry" className="text-center py-8 space-y-4">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto" />
        <h3 className="font-display text-3xl font-bold text-[#27324A]">{labels.greatJob}</h3>
        <p className="font-semibold text-pink-700">
          {medium === "gu"
            ? `તમે બધા ${formatNumber(ROUND_COUNT, medium)} શબ્દો બનાવ્યા!`
            : `You built all ${ROUND_COUNT} words!`}
        </p>
        <ToyButton variant="berry" size="lg" onClick={restart}>
          <RotateCcw className="w-5 h-5" />
          {labels.playAgain}
        </ToyButton>
      </BubbleCard>
    );
  }

  return (
    <BubbleCard className="space-y-5 text-center">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 font-display font-bold text-sm">
          {formatNumber(idx + 1, medium)} / {formatNumber(ROUND_COUNT, medium)}
        </span>
        <AudioButton text={current.word} lang="en" label={labels.listen} />
      </div>

      <div className="space-y-1">
        <div className="text-7xl leading-none">{current.emoji}</div>
        {medium === "gu" && <p className="text-sm font-bold text-slate-500">{current.gu}</p>}
      </div>

      {/* Answer slots */}
      <div className="flex items-center justify-center gap-3">
        {current.word.split("").map((_, slotIdx) => {
          const ch = pickedIndices[slotIdx] !== undefined ? letters[pickedIndices[slotIdx]].ch : "";
          return (
            <div
              key={slotIdx}
              className={cn(
                "w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 flex items-center justify-center font-display text-3xl sm:text-4xl font-bold transition-all",
                solved
                  ? "bg-emerald-100 border-emerald-400 text-emerald-800 scale-105"
                  : wrongFlash
                  ? "bg-rose-100 border-rose-400 text-rose-800"
                  : ch
                  ? "bg-sky-100 border-sky-400 text-[#27324A]"
                  : "bg-slate-50 border-dashed border-slate-300"
              )}
            >
              {ch}
            </div>
          );
        })}
      </div>

      {/* Scrambled letter buttons */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {letters.map((tile, tileIdx) => {
          const used = pickedIndices.includes(tileIdx);
          return (
            <button
              key={tile.id}
              type="button"
              disabled={used || solved}
              onClick={() => handleTapLetter(tileIdx)}
              className={cn(
                "w-16 h-16 sm:w-18 sm:h-18 rounded-2xl font-display text-3xl font-bold border-2 border-b-[5px] transition-all cursor-pointer",
                used
                  ? "opacity-25 bg-slate-100 border-slate-200 cursor-default"
                  : "bg-amber-300 border-amber-400 border-b-amber-500 text-[#27324A] hover:-translate-y-1"
              )}
            >
              {tile.ch}
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="pt-1 animate-pop-in">
          <ToyButton variant="meadow" size="lg" onClick={nextWord}>
            {idx + 1 >= words.length ? labels.greatJob : labels.next}
            <ArrowRight className="w-5 h-5" />
          </ToyButton>
        </div>
      )}
    </BubbleCard>
  );
}
