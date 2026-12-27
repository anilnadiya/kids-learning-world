"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import { cn, shuffle } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { ToyButton } from "@/components/ui/ToyButton";
import { BubbleCard } from "@/components/ui/BubbleCard";

interface SortItem {
  id: string;
  emoji: string;
  label: { en: string; gu: string };
  bucket: "fruit" | "animal";
}

const ALL_ITEMS: SortItem[] = [
  { id: "s-apple", emoji: "🍎", label: { en: "Apple", gu: "સફરજન" }, bucket: "fruit" },
  { id: "s-mango", emoji: "🥭", label: { en: "Mango", gu: "કેરી" }, bucket: "fruit" },
  { id: "s-banana", emoji: "🍌", label: { en: "Banana", gu: "કેળું" }, bucket: "fruit" },
  { id: "s-grapes", emoji: "🍇", label: { en: "Grapes", gu: "દ્રાક્ષ" }, bucket: "fruit" },
  { id: "s-lion", emoji: "🦁", label: { en: "Lion", gu: "સિંહ" }, bucket: "animal" },
  { id: "s-elephant", emoji: "🐘", label: { en: "Elephant", gu: "હાથી" }, bucket: "animal" },
  { id: "s-dog", emoji: "🐶", label: { en: "Dog", gu: "કૂતરો" }, bucket: "animal" },
  { id: "s-rabbit", emoji: "🐰", label: { en: "Rabbit", gu: "સસલું" }, bucket: "animal" },
];

export function DragDropSortGame() {
  const { medium, sfx, speak, completeItem } = useApp();
  const labels = t(medium);

  const [round, setRound] = useState(0);
  const items = useMemo(() => {
    void round;
    return shuffle(ALL_ITEMS);
  }, [round]);
  const [placed, setPlaced] = useState<Record<string, "fruit" | "animal">>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const remaining = items.filter((item) => !placed[item.id]);
  const fruitsPlaced = items.filter((i) => placed[i.id] === "fruit");
  const animalsPlaced = items.filter((i) => placed[i.id] === "animal");
  const done = remaining.length === 0 && items.length > 0;

  const tryPlace = (itemId: string, bucket: "fruit" | "animal") => {
    const item = items.find((i) => i.id === itemId);
    if (!item || placed[item.id]) return;

    if (item.bucket === bucket) {
      sfx("success");
      speak(item.label[medium], medium);
      const next = { ...placed, [item.id]: bucket };
      setPlaced(next);
      setSelectedId(null);
      setFeedback(null);

      if (Object.keys(next).length === items.length) {
        void completeItem({
          module: "games",
          category: "drag-drop",
          itemId: "fruit-animal-sort",
          title: medium === "gu" ? "વર્ગીકરણ રમત" : "Drag & Drop Sort",
          score: 100,
          starsReward: 3,
        });
      }
    } else {
      sfx("wrong");
      setFeedback(labels.keepGoing);
    }
  };

  const restart = () => {
    sfx("click");
    setPlaced({});
    setSelectedId(null);
    setFeedback(null);
    setRound((r) => r + 1);
  };

  return (
    <BubbleCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-bold text-[#27324A]">
            {medium === "gu" ? "સાચી ટોપલીમાં મૂકો!" : "Sort into the Right Basket!"}
          </h3>
          <p className="text-sm font-semibold text-slate-500">
            {medium === "gu"
              ? "ખેંચીને મૂકો અથવા પહેલાં ચિત્ર પર અને પછી ટોપલી પર ટેપ કરો."
              : "Drag & drop — or tap an item, then tap the matching basket!"}
          </p>
        </div>
        <ToyButton variant="white" size="sm" onClick={restart}>
          <RotateCcw className="w-4 h-4" />
          {labels.playAgain}
        </ToyButton>
      </div>

      {feedback && (
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-2 text-sm font-bold text-amber-800">
          {feedback}
        </div>
      )}

      {done && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between gap-3 animate-pop-in">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-500" />
            <div>
              <p className="font-display font-bold text-lg text-emerald-800">{labels.greatJob}</p>
              <p className="text-sm font-semibold text-emerald-700">
                {medium === "gu" ? "બધા ફળો અને પ્રાણીઓ સાચી જગ્યાએ મૂક્યા!" : "Every fruit & animal is sorted!"}
              </p>
            </div>
          </div>
          <ToyButton variant="meadow" size="sm" onClick={restart}>
            {labels.playAgain}
          </ToyButton>
        </div>
      )}

      {/* Draggable / Tappable Tray */}
      {remaining.length > 0 && (
        <div className="flex flex-wrap gap-3 justify-center p-4 rounded-3xl bg-amber-50/70 border-2 border-dashed border-amber-300">
          {remaining.map((item) => {
            const selected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", item.id);
                  setSelectedId(item.id);
                }}
                onClick={() => {
                  sfx("pop");
                  setSelectedId(selected ? null : item.id);
                }}
                className={cn(
                  "flex flex-col items-center justify-center w-22 h-22 sm:w-24 sm:h-24 rounded-2xl bg-white border-2 border-b-4 cursor-grab active:cursor-grabbing transition-all",
                  selected
                    ? "border-sky-500 border-b-sky-600 ring-4 ring-sky-200 -translate-y-1 scale-105"
                    : "border-slate-200 border-b-slate-300 hover:-translate-y-0.5"
                )}
              >
                <span className="text-4xl leading-none">{item.emoji}</span>
                <span className="text-[11px] font-display font-bold text-[#27324A] mt-1">
                  {item.label[medium]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Two Target Baskets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {(
          [
            {
              id: "fruit",
              emoji: "🧺",
              title: medium === "gu" ? "ફળો" : "Fruits",
              bg: "bg-rose-50",
              border: "border-rose-300",
              list: fruitsPlaced,
            },
            {
              id: "animal",
              emoji: "🌿",
              title: medium === "gu" ? "પ્રાણીઓ" : "Animals",
              bg: "bg-emerald-50",
              border: "border-emerald-300",
              list: animalsPlaced,
            },
          ] as const
        ).map((bucket) => (
          <div
            key={bucket.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              if (id) tryPlace(id, bucket.id);
            }}
            onClick={() => {
              if (selectedId) tryPlace(selectedId, bucket.id);
            }}
            className={cn(
              "min-h-[140px] rounded-3xl border-4 border-dashed p-4 flex flex-col items-center transition-all",
              bucket.bg,
              bucket.border,
              selectedId && "cursor-pointer ring-2 ring-sky-300 hover:scale-[1.01]"
            )}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{bucket.emoji}</span>
              <span className="font-display text-lg font-bold text-[#27324A]">
                {bucket.title}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {bucket.list.map((i) => (
                <div
                  key={i.id}
                  className="px-3 py-1.5 rounded-2xl bg-white border-2 border-slate-200 flex items-center gap-1.5 animate-pop-in"
                >
                  <span className="text-2xl">{i.emoji}</span>
                  <span className="text-xs font-display font-bold">{i.label[medium]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BubbleCard>
  );
}
