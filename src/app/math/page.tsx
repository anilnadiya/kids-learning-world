"use client";

import React, { useMemo, useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import {
  COUNTING_EMOJIS,
  PATTERNS,
  SHAPES,
  numberToEnglishWord,
  numberToGujaratiWord,
} from "@/data/math";
import { INDIAN_CURRENCY, SHOP_QUESTIONS } from "@/data/std1";
import { useApp } from "@/hooks/useApp";
import { t } from "@/data/i18n";
import { cn, formatNumber, shuffle } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { BubbleCard } from "@/components/ui/BubbleCard";
import { AudioButton } from "@/components/ui/AudioButton";
import { ToyButton } from "@/components/ui/ToyButton";

type MathTab = "numbers" | "names" | "counting" | "order" | "compare" | "ops" | "shapes" | "tables" | "place" | "money";

function ShapeSvg({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "circle":
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><circle cx="50" cy="50" r="40" fill={color} /></svg>;
    case "square":
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><rect x="14" y="14" width="72" height="72" rx="8" fill={color} /></svg>;
    case "triangle":
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><polygon points="50,12 90,86 10,86" fill={color} strokeLinejoin="round" /></svg>;
    case "rectangle":
      return <svg viewBox="0 0 100 100" className="w-24 h-20 mx-auto"><rect x="6" y="22" width="88" height="56" rx="8" fill={color} /></svg>;
    case "star":
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><polygon points="50,8 62,36 93,39 69,59 76,89 50,73 24,89 31,59 7,39 38,36" fill={color} /></svg>;
    case "heart":
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><path d="M50 86C50 86 12 62 12 35C12 20 24 12 36 12C43 12 48 17 50 22C52 17 57 12 64 12C76 12 88 20 88 35C88 62 50 86 50 86Z" fill={color} /></svg>;
    case "oval":
      return <svg viewBox="0 0 100 100" className="w-24 h-20 mx-auto"><ellipse cx="50" cy="50" rx="42" ry="28" fill={color} /></svg>;
    default:
      return <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto"><polygon points="50,8 90,50 50,92 10,50" fill={color} /></svg>;
  }
}

export default function MathPage() {
  const { medium, speak, sfx, completeItem } = useApp();
  const labels = t(medium);

  const [tab, setTab] = useState<MathTab>("numbers");
  const [selectedNum, setSelectedNum] = useState(1);

  // Counting game state
  const [countRound, setCountRound] = useState(0);
  const countTarget = useMemo(() => (countRound % 9) + 2, [countRound]);
  const countEmoji = COUNTING_EMOJIS[countRound % COUNTING_EMOJIS.length];
  const [countFeedback, setCountFeedback] = useState<"ok" | "try" | null>(null);
  const countOptions = useMemo(() => {
    const set = new Set<number>([countTarget]);
    while (set.size < 4) {
      set.add(Math.max(1, Math.min(10, countTarget + Math.floor(Math.random() * 5) - 2)));
    }
    return shuffle([...set]);
  }, [countTarget]);

  // Before / After / Between state
  const [orderRound, setOrderRound] = useState(0);
  const orderMode = (["before", "after", "between"] as const)[orderRound % 3];
  const orderBase = useMemo(() => 3 + ((orderRound * 7) % 16), [orderRound]);
  const orderAnswer = orderMode === "before" ? orderBase - 1 : orderMode === "after" ? orderBase + 1 : orderBase;
  const [orderFeedback, setOrderFeedback] = useState<"ok" | "try" | null>(null);
  const orderOptions = useMemo(() => {
    const set = new Set<number>([orderAnswer, orderAnswer + 1, orderAnswer - 1, orderAnswer + 2].filter((n) => n >= 0));
    return shuffle([...set].slice(0, 4));
  }, [orderAnswer]);

  // Addition & Subtraction state
  const [opRound, setOpRound] = useState(0);
  const isAdd = opRound % 2 === 0;
  const numA = useMemo(() => 2 + ((opRound * 3) % 6), [opRound]);
  const numB = useMemo(() => 1 + ((opRound * 5) % (isAdd ? 5 : numA)), [opRound, isAdd, numA]);
  const opAnswer = isAdd ? numA + numB : numA - numB;
  const [opFeedback, setOpFeedback] = useState<"ok" | "try" | null>(null);
  const opOptions = useMemo(() => {
    const set = new Set<number>([opAnswer, Math.max(0, opAnswer + 1), Math.max(0, opAnswer - 1), opAnswer + 2]);
    return shuffle([...set].slice(0, 4));
  }, [opAnswer]);

  // Pattern state
  const [patternIdx, setPatternIdx] = useState(0);
  const [patternOk, setPatternOk] = useState<boolean | null>(null);
  const currentPattern = PATTERNS[patternIdx % PATTERNS.length];

  // Compare (<, =, >) state
  const [cmpRound, setCmpRound] = useState(0);
  const cmpLeft = useMemo(() => 1 + ((cmpRound * 4) % 9), [cmpRound]);
  const cmpRight = useMemo(() => (cmpRound % 4 === 0 ? cmpLeft : 1 + ((cmpRound * 3 + 2) % 9)), [cmpRound, cmpLeft]);
  const cmpAnswer = cmpLeft > cmpRight ? ">" : cmpLeft < cmpRight ? "<" : "=";
  const [cmpFeedback, setCmpFeedback] = useState<"ok" | "try" | null>(null);

  // Times Tables Preview (Std 1 bridge!)
  const [tableNum, setTableNum] = useState(2);

  // Place Value (Tens & Ones) + Indian Money Shop (Std 1)
  const [pvNum, setPvNum] = useState(24);
  const [shopIdx, setShopIdx] = useState(0);
  const [shopFeedback, setShopFeedback] = useState<"ok" | "try" | null>(null);
  const currentShop = SHOP_QUESTIONS[shopIdx % SHOP_QUESTIONS.length];

  const tabItems: TabItem<MathTab>[] = [
    { id: "numbers", label: "1–100", emoji: "🔢" },
    { id: "names", label: medium === "gu" ? "સંખ્યા નામ" : "Names", emoji: "📝" },
    { id: "counting", label: medium === "gu" ? "ગણતરી" : "Counting", emoji: "🍎" },
    { id: "order", label: medium === "gu" ? "પહેલાં/પછી" : "Before/After", emoji: "↔️" },
    { id: "compare", label: medium === "gu" ? "નાનું/મોટું" : "Compare", emoji: "⚖️" },
    { id: "ops", label: medium === "gu" ? "સરવાળા/બાદબાકી" : "+ and −", emoji: "➕" },
    { id: "shapes", label: medium === "gu" ? "આકાર અને પેટર્ન" : "Shapes", emoji: "🔺" },
    { id: "tables", label: medium === "gu" ? "ઘડિયા" : "Tables", emoji: "✖️" },
    { id: "place", label: medium === "gu" ? "દશક/એકમ" : "Tens & Ones", emoji: "🧱" },
    { id: "money", label: medium === "gu" ? "₹ ચલણ" : "₹ Money", emoji: "💰" },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title={labels.worlds.math.title}
        subtitle={labels.worlds.math.sub}
        emoji="🧮"
        accentClass="from-violet-400 to-purple-500"
      />

      <Tabs items={tabItems} activeId={tab} onChange={setTab} />

      {/* 1-100 Chart */}
      {tab === "numbers" && (
        <div className="space-y-4">
          <BubbleCard tone="grape" className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-3xl bg-violet-500 text-white font-display text-4xl font-bold flex items-center justify-center shadow-md">
                {formatNumber(selectedNum, medium)}
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#27324A]">
                  {medium === "gu" ? numberToGujaratiWord(selectedNum) : numberToEnglishWord(selectedNum)}
                </h2>
                <p className="text-sm font-bold text-violet-700">
                  {medium === "gu"
                    ? `સંખ્યા ${formatNumber(selectedNum, "gu")}`
                    : `Number ${selectedNum}`}
                </p>
              </div>
            </div>
            <AudioButton
              text={medium === "gu" ? numberToGujaratiWord(selectedNum) : numberToEnglishWord(selectedNum)}
              lang={medium}
              fallbackText={numberToEnglishWord(selectedNum)}
              label={labels.listen}
              size="md"
            />
          </BubbleCard>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setSelectedNum(n);
                  sfx("pop");
                  speak(
                    medium === "gu" ? numberToGujaratiWord(n) : String(n),
                    medium,
                    numberToEnglishWord(n)
                  );
                }}
                className={cn(
                  "aspect-square rounded-xl font-display font-bold text-base sm:text-lg border-2 border-b-4 cursor-pointer transition-all",
                  selectedNum === n
                    ? "bg-violet-500 text-white border-violet-600 border-b-violet-700 scale-105"
                    : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-violet-50"
                )}
              >
                {formatNumber(n, medium)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Number Names 1-20 */}
      {tab === "names" && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
            <BubbleCard
              key={n}
              interactive
              onClick={() => {
                sfx("pop");
                speak(
                  medium === "gu" ? numberToGujaratiWord(n) : numberToEnglishWord(n),
                  medium,
                  numberToEnglishWord(n)
                );
              }}
              className="text-center py-4 space-y-1"
            >
              <div className="font-display text-3xl font-bold text-violet-600">
                {formatNumber(n, medium)}
              </div>
              <div
                className={cn(
                  "text-base font-bold text-[#27324A]",
                  medium === "gu" ? "font-gujarati" : "font-display"
                )}
              >
                {medium === "gu" ? numberToGujaratiWord(n) : numberToEnglishWord(n)}
              </div>
            </BubbleCard>
          ))}
        </div>
      )}

      {/* Counting */}
      {tab === "counting" && (
        <BubbleCard className="text-center space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#27324A]">
            {medium === "gu" ? "કેટલા છે? ગણીને જવાબ આપો!" : "How many do you see?"}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 p-5 rounded-3xl bg-amber-50 border-2 border-amber-200 max-w-xl mx-auto">
            {Array.from({ length: countTarget }).map((_, i) => (
              <span key={i} className="text-5xl animate-pop-in">
                {countEmoji}
              </span>
            ))}
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            {countOptions.map((opt) => (
              <ToyButton
                key={opt}
                variant={countFeedback === "ok" && opt === countTarget ? "meadow" : "white"}
                size="lg"
                className="min-w-[76px] text-2xl"
                onClick={() => {
                  if (opt === countTarget) {
                    sfx("success");
                    setCountFeedback("ok");
                    void completeItem({
                      module: "math",
                      category: "counting",
                      itemId: `count-${countTarget}`,
                      title: `Counted ${countTarget}`,
                      starsReward: 1,
                    });
                  } else {
                    sfx("wrong");
                    setCountFeedback("try");
                  }
                }}
              >
                {formatNumber(opt, medium)}
              </ToyButton>
            ))}
          </div>

          {countFeedback === "ok" && (
            <ToyButton
              variant="primary"
              onClick={() => {
                setCountFeedback(null);
                setCountRound((r) => r + 1);
              }}
            >
              <Sparkles className="w-4 h-4" />
              {labels.next}
            </ToyButton>
          )}
          {countFeedback === "try" && (
            <p className="font-display font-bold text-amber-700">{labels.keepGoing}</p>
          )}
        </BubbleCard>
      )}

      {/* Before / After / Between */}
      {tab === "order" && (
        <BubbleCard className="text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 font-display font-bold text-sm uppercase">
            {orderMode === "before"
              ? medium === "gu" ? "પહેલાં શું આવે?" : "What comes BEFORE?"
              : orderMode === "after"
              ? medium === "gu" ? "પછી શું આવે?" : "What comes AFTER?"
              : medium === "gu" ? "વચ્ચે શું આવે?" : "What comes BETWEEN?"}
          </span>

          <div className="flex items-center justify-center gap-3 sm:gap-5 font-display text-4xl sm:text-6xl font-bold">
            {orderMode === "before" && (
              <>
                <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-4 border-dashed border-violet-400 bg-violet-50 flex items-center justify-center text-violet-600">
                  {orderFeedback === "ok" ? formatNumber(orderAnswer, medium) : "?"}
                </span>
                <span className="text-[#27324A]">{formatNumber(orderBase, medium)}</span>
              </>
            )}
            {orderMode === "after" && (
              <>
                <span className="text-[#27324A]">{formatNumber(orderBase, medium)}</span>
                <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-4 border-dashed border-violet-400 bg-violet-50 flex items-center justify-center text-violet-600">
                  {orderFeedback === "ok" ? formatNumber(orderAnswer, medium) : "?"}
                </span>
              </>
            )}
            {orderMode === "between" && (
              <>
                <span className="text-[#27324A]">{formatNumber(orderBase - 1, medium)}</span>
                <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-4 border-dashed border-violet-400 bg-violet-50 flex items-center justify-center text-violet-600">
                  {orderFeedback === "ok" ? formatNumber(orderAnswer, medium) : "?"}
                </span>
                <span className="text-[#27324A]">{formatNumber(orderBase + 1, medium)}</span>
              </>
            )}
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            {orderOptions.map((opt) => (
              <ToyButton
                key={opt}
                variant={orderFeedback === "ok" && opt === orderAnswer ? "meadow" : "white"}
                size="lg"
                className="min-w-[76px] text-2xl"
                onClick={() => {
                  if (opt === orderAnswer) {
                    sfx("success");
                    setOrderFeedback("ok");
                    void completeItem({
                      module: "math",
                      category: "order",
                      itemId: `order-${orderMode}-${orderBase}`,
                      title: `${orderMode}: ${orderAnswer}`,
                      starsReward: 1,
                    });
                  } else {
                    sfx("wrong");
                    setOrderFeedback("try");
                  }
                }}
              >
                {formatNumber(opt, medium)}
              </ToyButton>
            ))}
          </div>

          <ToyButton
            variant="primary"
            onClick={() => {
              setOrderFeedback(null);
              setOrderRound((r) => r + 1);
            }}
          >
            <RefreshCw className="w-4 h-4" />
            {labels.next}
          </ToyButton>
        </BubbleCard>
      )}

      {/* Compare (<, =, >) */}
      {tab === "compare" && (
        <BubbleCard className="text-center space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#27324A]">
            {medium === "gu" ? "કઈ સંખ્યા મોટી છે? સાચું ચિહ્ન પસંદ કરો!" : "Pick the right sign: <  =  >"}
          </h2>

          <div className="flex items-center justify-center gap-4 sm:gap-6 font-display text-4xl sm:text-5xl font-bold flex-wrap">
            <div className="p-4 rounded-3xl bg-sky-50 border-2 border-sky-200 min-w-[110px]">
              <div className="text-sky-700">{formatNumber(cmpLeft, medium)}</div>
              <div className="text-base mt-1 leading-snug">{"🍎".repeat(cmpLeft)}</div>
            </div>
            <div className="w-18 h-18 rounded-full bg-amber-100 border-4 border-dashed border-amber-400 flex items-center justify-center text-amber-700">
              {cmpFeedback === "ok" ? cmpAnswer : "?"}
            </div>
            <div className="p-4 rounded-3xl bg-pink-50 border-2 border-pink-200 min-w-[110px]">
              <div className="text-pink-700">{formatNumber(cmpRight, medium)}</div>
              <div className="text-base mt-1 leading-snug">{"🍎".repeat(cmpRight)}</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            {(["<", "=", ">"] as const).map((sym) => (
              <ToyButton
                key={sym}
                variant={cmpFeedback === "ok" && sym === cmpAnswer ? "meadow" : "white"}
                size="lg"
                className="w-20 h-16 text-3xl"
                onClick={() => {
                  if (sym === cmpAnswer) {
                    sfx("success");
                    setCmpFeedback("ok");
                    void completeItem({
                      module: "math",
                      category: "compare",
                      itemId: `cmp-${cmpLeft}-${cmpRight}`,
                      title: `${cmpLeft} ${sym} ${cmpRight}`,
                      starsReward: 1,
                    });
                  } else {
                    sfx("wrong");
                    setCmpFeedback("try");
                  }
                }}
              >
                {sym}
              </ToyButton>
            ))}
          </div>

          {cmpFeedback === "try" && (
            <p className="font-display font-bold text-amber-700">{labels.keepGoing}</p>
          )}
          <ToyButton
            variant="primary"
            onClick={() => {
              setCmpFeedback(null);
              setCmpRound((r) => r + 1);
            }}
          >
            <RefreshCw className="w-4 h-4" />
            {labels.next}
          </ToyButton>
        </BubbleCard>
      )}

      {/* Times Tables Preview (1–10) */}
      {tab === "tables" && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  sfx("click");
                  setTableNum(n);
                }}
                className={cn(
                  "shrink-0 w-12 h-12 rounded-2xl font-display text-xl font-bold border-2 border-b-4 cursor-pointer transition-all",
                  tableNum === n
                    ? "bg-violet-500 text-white border-violet-600 border-b-violet-700 scale-105"
                    : "bg-white text-[#27324A] border-slate-200 border-b-slate-300 hover:bg-violet-50"
                )}
              >
                {formatNumber(n, medium)}
              </button>
            ))}
          </div>

          <BubbleCard tone="grape" className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#27324A] text-center">
              {medium === "gu"
                ? `${formatNumber(tableNum, medium)} નો ઘડિયો`
                : `Table of ${tableNum}`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((mult) => {
                const prod = tableNum * mult;
                return (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => {
                      sfx("pop");
                      speak(`${tableNum} times ${mult} equals ${prod}`, "en");
                    }}
                    className="rounded-2xl bg-white border-2 border-violet-200 px-4 py-3 flex items-center justify-between font-display text-xl font-bold text-[#27324A] hover:bg-violet-100/60 cursor-pointer transition-colors"
                  >
                    <span>
                      {formatNumber(tableNum, medium)} × {formatNumber(mult, medium)}
                    </span>
                    <span className="text-violet-600">= {formatNumber(prod, medium)}</span>
                  </button>
                );
              })}
            </div>
          </BubbleCard>
        </div>
      )}

      {/* Place Value: Tens & Ones (Std 1) */}
      {tab === "place" && (
        <BubbleCard tone="sky" className="text-center space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#27324A]">
            🧱 {medium === "gu" ? "દશક અને એકમ (Place Value)" : "Tens & Ones (Place Value)"}
          </h2>
          <div className="flex items-center justify-center gap-4">
            <ToyButton
              variant="white"
              size="sm"
              onClick={() => setPvNum((n) => Math.max(10, n - 1))}
            >
              −
            </ToyButton>
            <div className="font-display text-6xl font-bold text-sky-600 min-w-[96px]">
              {formatNumber(pvNum, medium)}
            </div>
            <ToyButton
              variant="white"
              size="sm"
              onClick={() => setPvNum((n) => Math.min(99, n + 1))}
            >
              +
            </ToyButton>
          </div>

          <input
            type="range"
            min={10}
            max={99}
            value={pvNum}
            onChange={(e) => setPvNum(Number(e.target.value))}
            className="w-full max-w-sm accent-sky-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            <div className="rounded-3xl bg-white border-2 border-sky-200 p-4 space-y-2">
              <p className="font-display text-lg font-bold text-sky-700">
                {formatNumber(Math.floor(pvNum / 10), medium)}{" "}
                {medium === "gu" ? "દશક" : "Tens"} (= {formatNumber(Math.floor(pvNum / 10) * 10, medium)})
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: Math.floor(pvNum / 10) }).map((_, i) => (
                  <span
                    key={i}
                    className="w-5 h-12 rounded-md bg-sky-400 border border-sky-600 inline-block"
                  />
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-white border-2 border-amber-200 p-4 space-y-2">
              <p className="font-display text-lg font-bold text-amber-700">
                {formatNumber(pvNum % 10, medium)}{" "}
                {medium === "gu" ? "એકમ" : "Ones"} (= {formatNumber(pvNum % 10, medium)})
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: pvNum % 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full bg-amber-400 border border-amber-600 inline-block"
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="font-display text-xl font-bold text-[#27324A]">
            {formatNumber(Math.floor(pvNum / 10) * 10, medium)} + {formatNumber(pvNum % 10, medium)} ={" "}
            <span className="text-emerald-600">{formatNumber(pvNum, medium)}</span>
          </p>
        </BubbleCard>
      )}

      {/* Indian Money ₹ Coins, Notes & Mini Shop (Std 1) */}
      {tab === "money" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {INDIAN_CURRENCY.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => {
                  sfx("pop");
                  speak(c.label[medium], medium === "gu" ? "gu-IN" : "en-IN");
                }}
                className="p-3 rounded-2xl border-2 border-b-4 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: c.color, borderColor: c.border }}
              >
                <span
                  className={cn(
                    "font-display font-bold text-xl flex items-center justify-center border-2 bg-white/75",
                    c.kind === "coin" ? "w-12 h-12 rounded-full" : "w-16 h-10 rounded-lg"
                  )}
                  style={{ borderColor: c.border }}
                >
                  ₹{formatNumber(c.value, medium)}
                </span>
                <span className="text-xs font-display font-bold text-[#27324A]">
                  {c.label[medium]}
                </span>
              </button>
            ))}
          </div>

          <BubbleCard tone="sun" className="text-center space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              🛒 {medium === "gu" ? "નાનકડી દુકાન — કુલ ₹ કેટલા થયા?" : "Mini Shop — How much in total?"}
            </h2>
            <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap font-display">
              <div className="rounded-3xl bg-white border-2 border-amber-200 px-5 py-4">
                <div className="text-5xl">{currentShop.itemA.emoji}</div>
                <p className="font-bold text-[#27324A] mt-1">{currentShop.itemA.name[medium]}</p>
                <p className="text-lg font-bold text-emerald-700">₹{formatNumber(currentShop.itemA.price, medium)}</p>
              </div>
              <span className="text-3xl font-bold text-amber-600">+</span>
              <div className="rounded-3xl bg-white border-2 border-amber-200 px-5 py-4">
                <div className="text-5xl">{currentShop.itemB.emoji}</div>
                <p className="font-bold text-[#27324A] mt-1">{currentShop.itemB.name[medium]}</p>
                <p className="text-lg font-bold text-emerald-700">₹{formatNumber(currentShop.itemB.price, medium)}</p>
              </div>
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              {currentShop.options.map((opt) => (
                <ToyButton
                  key={opt}
                  variant={shopFeedback === "ok" && opt === currentShop.total ? "meadow" : "white"}
                  size="lg"
                  onClick={() => {
                    if (opt === currentShop.total) {
                      sfx("success");
                      setShopFeedback("ok");
                      void completeItem({
                        module: "math",
                        category: "money",
                        itemId: currentShop.id,
                        title: `Shop total ₹${currentShop.total}`,
                        starsReward: 2,
                      });
                    } else {
                      sfx("wrong");
                      setShopFeedback("try");
                    }
                  }}
                >
                  ₹{formatNumber(opt, medium)}
                </ToyButton>
              ))}
            </div>
            {shopFeedback === "try" && (
              <p className="font-display font-bold text-amber-800">{labels.keepGoing}</p>
            )}
            <ToyButton
              variant="primary"
              onClick={() => {
                setShopFeedback(null);
                setShopIdx((i) => i + 1);
              }}
            >
              <RefreshCw className="w-4 h-4" />
              {labels.next}
            </ToyButton>
          </BubbleCard>
        </div>
      )}

      {/* Addition & Subtraction */}
      {tab === "ops" && (
        <BubbleCard className="text-center space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#27324A]">
            {isAdd
              ? medium === "gu" ? "ચાલો સરવાળો કરીએ!" : "Let's Add!"
              : medium === "gu" ? "ચાલો બાદબાકી કરીએ!" : "Let's Subtract!"}
          </h2>

          <div className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap font-display text-4xl sm:text-5xl font-bold">
            <div className="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 min-w-[90px]">
              <div>{formatNumber(numA, medium)}</div>
              <div className="text-lg tracking-tight mt-1">{"⭐".repeat(numA)}</div>
            </div>
            <span className="text-violet-600">{isAdd ? "+" : "−"}</span>
            <div className="p-3 rounded-2xl bg-pink-50 border-2 border-pink-200 min-w-[90px]">
              <div>{formatNumber(numB, medium)}</div>
              <div className="text-lg tracking-tight mt-1">{"⭐".repeat(numB)}</div>
            </div>
            <span className="text-slate-400">=</span>
            <div className="p-3 rounded-2xl bg-emerald-50 border-4 border-dashed border-emerald-400 min-w-[84px] text-emerald-700">
              {opFeedback === "ok" ? formatNumber(opAnswer, medium) : "?"}
            </div>
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            {opOptions.map((opt) => (
              <ToyButton
                key={opt}
                variant={opFeedback === "ok" && opt === opAnswer ? "meadow" : "white"}
                size="lg"
                className="min-w-[76px] text-2xl"
                onClick={() => {
                  if (opt === opAnswer) {
                    sfx("success");
                    setOpFeedback("ok");
                    void completeItem({
                      module: "math",
                      category: isAdd ? "addition" : "subtraction",
                      itemId: `op-${isAdd ? "add" : "sub"}-${numA}-${numB}`,
                      title: `${numA} ${isAdd ? "+" : "-"} ${numB} = ${opAnswer}`,
                      starsReward: 2,
                    });
                  } else {
                    sfx("wrong");
                    setOpFeedback("try");
                  }
                }}
              >
                {formatNumber(opt, medium)}
              </ToyButton>
            ))}
          </div>

          <ToyButton
            variant="primary"
            onClick={() => {
              setOpFeedback(null);
              setOpRound((r) => r + 1);
            }}
          >
            <RefreshCw className="w-4 h-4" />
            {labels.next}
          </ToyButton>
        </BubbleCard>
      )}

      {/* Shapes & Patterns */}
      {tab === "shapes" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SHAPES.map((s) => (
              <BubbleCard
                key={s.id}
                interactive
                onClick={() => {
                  sfx("pop");
                  speak(s.name[medium], medium, s.name.en);
                  void completeItem({
                    module: "math",
                    category: "shapes",
                    itemId: `shape-${s.id}`,
                    title: s.name[medium],
                    silentIfAlreadyDone: true,
                  });
                }}
                className="text-center space-y-2"
              >
                <ShapeSvg id={s.id} color={s.color} />
                <div className="font-display text-xl font-bold text-[#27324A]">{s.name[medium]}</div>
                <p className="text-xs font-semibold text-slate-500">{s.example[medium]}</p>
              </BubbleCard>
            ))}
          </div>

          <BubbleCard tone="sun" className="text-center space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#27324A]">
              🧩 {medium === "gu" ? "પેટર્ન પૂર્ણ કરો!" : "Complete the Pattern!"}
            </h2>
            <p className="text-sm font-bold text-amber-800">{currentPattern.hint[medium]}</p>
            <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
              {currentPattern.sequence.map((em, i) => (
                <span key={i} className="w-14 h-14 rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-3xl">
                  {em}
                </span>
              ))}
              <span className="w-14 h-14 rounded-2xl bg-amber-200 border-4 border-dashed border-amber-500 flex items-center justify-center text-3xl font-display font-bold">
                {patternOk ? currentPattern.answer : "?"}
              </span>
            </div>
            <div className="flex items-center justify-center gap-3">
              {currentPattern.options.map((opt) => (
                <ToyButton
                  key={opt}
                  variant={patternOk && opt === currentPattern.answer ? "meadow" : "white"}
                  size="lg"
                  className="text-3xl"
                  onClick={() => {
                    if (opt === currentPattern.answer) {
                      sfx("success");
                      setPatternOk(true);
                      void completeItem({
                        module: "math",
                        category: "patterns",
                        itemId: `pattern-${currentPattern.id}`,
                        title: `Pattern ${patternIdx + 1}`,
                        starsReward: 2,
                      });
                    } else {
                      sfx("wrong");
                      setPatternOk(false);
                    }
                  }}
                >
                  {opt}
                </ToyButton>
              ))}
            </div>
            {patternOk && (
              <ToyButton
                variant="primary"
                onClick={() => {
                  setPatternOk(null);
                  setPatternIdx((i) => i + 1);
                }}
              >
                {labels.next}
              </ToyButton>
            )}
          </BubbleCard>
        </div>
      )}
    </div>
  );
}
