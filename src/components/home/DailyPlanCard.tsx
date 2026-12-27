"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { DailyPlanTask } from "@/lib/daily-plan";
import type { Medium } from "@/data/types";
import { cn, formatNumber } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface DailyPlanCardProps {
  tasks: DailyPlanTask[];
  medium: Medium;
  gradeLabel: string;
  todayStars: number;
  dailyGoal: number;
  onSelectTask?: () => void;
}

export function DailyPlanCard({
  tasks,
  medium,
  gradeLabel,
  todayStars,
  dailyGoal,
  onSelectTask,
}: DailyPlanCardProps) {
  const doneCount = tasks.filter((t) => t.completed).length;
  const allDone = doneCount === tasks.length && tasks.length > 0;

  return (
    <section className="rounded-[2rem] bg-white border-2 border-amber-200 border-b-[6px] border-b-amber-300 p-5 sm:p-6 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-2xl">
            {allDone ? "🎉" : "🗓️"}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#27324A]">
                {medium === "gu" ? "આજનો શીખવાનો પ્લાન" : "Today's Learning Plan"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-xs font-display font-bold">
                {gradeLabel}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              {allDone
                ? medium === "gu"
                  ? "વાહ! આજનાં બધાં ૪ કાર્યો પૂરાં થયાં!"
                  : "Amazing! All 4 daily activities complete!"
                : medium === "gu"
                ? `${formatNumber(doneCount, medium)} / ${formatNumber(tasks.length, medium)} પૂર્ણ · આજે ${formatNumber(todayStars, medium)}/${formatNumber(dailyGoal, medium)} તારા`
                : `${doneCount} of ${tasks.length} done · ${todayStars}/${dailyGoal} stars today`}
            </p>
          </div>
        </div>

        <div className="w-full sm:w-48 shrink-0">
          <ProgressBar
            value={doneCount}
            max={tasks.length}
            colorClass={allDone ? "bg-emerald-400" : "bg-amber-400"}
            label="Daily learning plan progress"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {tasks.map((task, idx) => (
          <Link
            key={task.id}
            href={task.href}
            onClick={onSelectTask}
            className={cn(
              "group rounded-2xl border-2 border-b-4 p-3.5 flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5",
              task.completed
                ? "bg-emerald-50 border-emerald-300 border-b-emerald-400"
                : `${task.accentBg} ${task.accentBorder} border-b-slate-300/80`
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl leading-none">{task.emoji}</span>
              {task.completed ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              ) : (
                <span className="w-6 h-6 rounded-full bg-white/90 text-xs font-display font-bold text-slate-500 flex items-center justify-center border border-slate-200">
                  {formatNumber(idx + 1, medium)}
                </span>
              )}
            </div>

            <div className="space-y-0.5">
              <h3 className="font-display text-base font-bold text-[#27324A] leading-snug">
                {task.title[medium]}
              </h3>
              <p className="text-xs font-semibold text-slate-500 leading-snug">
                {task.hint[medium]}
              </p>
            </div>

            <div className="flex items-center gap-1 text-xs font-display font-bold text-sky-700 group-hover:translate-x-0.5 transition-transform">
              {task.completed ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">
                    {medium === "gu" ? "પૂર્ણ!" : "Done!"}
                  </span>
                </>
              ) : (
                <>
                  <span>{medium === "gu" ? "શરૂ કરો" : "Start"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
