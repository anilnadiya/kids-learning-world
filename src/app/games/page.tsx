"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PenTool } from "lucide-react";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { ToyButton } from "@/components/ui/ToyButton";
import { MemoryMatchGame } from "@/components/games/MemoryMatchGame";
import { DragDropSortGame } from "@/components/games/DragDropSortGame";
import { PictureIdGame } from "@/components/games/PictureIdGame";
import { QuizGame } from "@/components/games/QuizGame";
import { WordPuzzleGame } from "@/components/games/WordPuzzleGame";

type GameTab = "match" | "sort" | "picture" | "quiz" | "puzzle";

export default function GamesPage() {
  const { medium } = useApp();
  const labels = t(medium);
  const [tab, setTab] = useState<GameTab>("match");

  const tabItems: TabItem<GameTab>[] = [
    { id: "match", label: medium === "gu" ? "જોડકાં" : "Memory Match", emoji: "🃏" },
    { id: "sort", label: medium === "gu" ? "વર્ગીકરણ" : "Drag & Drop", emoji: "🧺" },
    { id: "picture", label: medium === "gu" ? "ચિત્ર શોધો" : "Picture ID", emoji: "🖼️" },
    { id: "quiz", label: medium === "gu" ? "ક્વિઝ" : "Quiz", emoji: "❓" },
    { id: "puzzle", label: medium === "gu" ? "શબ્દ પઝલ" : "Word Puzzle", emoji: "🧩" },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.games.title}
        subtitle={labels.worlds.games.sub}
        emoji="🎮"
        accentClass="from-amber-400 to-orange-500"
        rightSlot={
          <Link href="/tracing">
            <ToyButton variant="berry" size="sm">
              <PenTool className="w-4 h-4" />
              {labels.worlds.tracing.title}
            </ToyButton>
          </Link>
        }
      />

      <Tabs items={tabItems} activeId={tab} onChange={setTab} />

      {tab === "match" && <MemoryMatchGame />}
      {tab === "sort" && <DragDropSortGame />}
      {tab === "picture" && <PictureIdGame />}
      {tab === "quiz" && <QuizGame />}
      {tab === "puzzle" && <WordPuzzleGame />}
    </div>
  );
}
