"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { cn, formatNumber, pickRandom, shuffle } from "@/lib/utils";
import { GK_CATEGORIES } from "@/data/gk";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { ToyButton } from "@/components/ui/ToyButton";
import { BubbleCard } from "@/components/ui/BubbleCard";

interface Card {
  uid: string;
  pairId: string;
  emoji: string;
  label: string;
}

function buildDeck(medium: "en" | "gu"): Card[] {
  const pool = GK_CATEGORIES.flatMap((c) => c.items);
  const chosen = pickRandom(pool, 6);
  const cards: Card[] = [];
  for (const item of chosen) {
    cards.push({ uid: `${item.id}-1`, pairId: item.id, emoji: item.emoji, label: item[medium] });
    cards.push({ uid: `${item.id}-2`, pairId: item.id, emoji: item.emoji, label: item[medium] });
  }
  return shuffle(cards);
}

export function MemoryMatchGame() {
  const { medium, sfx, speak, completeItem } = useApp();
  const labels = t(medium);

  const [round, setRound] = useState(0);
  const deck = useMemo(() => {
    void round;
    return buildDeck(medium);
  }, [medium, round]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const won = matched.size === deck.length / 2 && deck.length > 0;

  const handleFlip = (card: Card) => {
    if (locked || flipped.includes(card.uid) || matched.has(card.pairId)) return;
    sfx("pop");
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId) {
        const nextMatched = new Set(matched);
        nextMatched.add(card.pairId);
        setMatched(nextMatched);
        setFlipped([]);
        sfx("success");
        speak(card.label, medium);

        if (nextMatched.size === deck.length / 2) {
          void completeItem({
            module: "games",
            category: "matching",
            itemId: "memory-match",
            title: medium === "gu" ? "જોડકાંની રમત" : "Memory Match",
            score: Math.max(60, 120 - moves * 4),
            starsReward: 3,
          });
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const restart = () => {
    sfx("click");
    setFlipped([]);
    setMatched(new Set());
    setMoves(0);
    setLocked(false);
    setRound((r) => r + 1);
  };

  return (
    <BubbleCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold text-[#27324A]">
            {medium === "gu" ? "જોડકાં શોધો!" : "Find the Matching Pairs!"}
          </h3>
          <p className="text-sm font-semibold text-slate-500">
            {medium === "gu"
              ? `ચાલ: ${formatNumber(moves, medium)} · જોડી: ${formatNumber(matched.size, medium)}/${formatNumber(6, medium)}`
              : `Moves: ${moves} · Pairs: ${matched.size}/6`}
          </p>
        </div>
        <ToyButton variant="white" size="sm" onClick={restart}>
          <RotateCcw className="w-4 h-4" />
          {labels.playAgain}
        </ToyButton>
      </div>

      {won && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between gap-3 animate-pop-in">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-display font-bold text-lg text-emerald-800">{labels.greatJob}</p>
              <p className="text-sm font-semibold text-emerald-700">
                {medium === "gu" ? "તમે બધી જોડી શોધી લીધી!" : "You matched every single pair!"}
              </p>
            </div>
          </div>
          <ToyButton variant="meadow" size="sm" onClick={restart}>
            {labels.playAgain}
          </ToyButton>
        </div>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {deck.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.has(card.pairId);
          const isDone = matched.has(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className={cn(
                "aspect-square rounded-3xl border-2 border-b-[5px] flex flex-col items-center justify-center p-2 transition-all cursor-pointer select-none",
                isDone
                  ? "bg-emerald-50 border-emerald-300 border-b-emerald-400 scale-[0.98]"
                  : isOpen
                  ? "bg-white border-sky-300 border-b-sky-400"
                  : "bg-gradient-to-br from-sky-400 to-indigo-400 border-indigo-500 border-b-indigo-600 hover:-translate-y-0.5"
              )}
              aria-label={isOpen ? card.label : "Hidden card"}
            >
              {isOpen ? (
                <>
                  <span className="text-4xl sm:text-5xl leading-none mb-1">{card.emoji}</span>
                  <span className="text-[11px] sm:text-xs font-display font-bold text-[#27324A] text-center leading-tight">
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="text-3xl sm:text-4xl text-white font-display font-bold">?</span>
              )}
            </button>
          );
        })}
      </div>
    </BubbleCard>
  );
}
