"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useApp } from "@/hooks/useApp";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  emoji?: string;
}

interface TabsProps<T extends string> {
  items: TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  className?: string;
}

export function Tabs<T extends string>({ items, activeId, onChange, className }: TabsProps<T>) {
  const { sfx } = useApp();

  return (
    <div
      className={cn(
        "flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              sfx("click");
              onChange(item.id);
            }}
            className={cn(
              "shrink-0 inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-2xl font-display font-semibold text-sm sm:text-base transition-all cursor-pointer border-2",
              active
                ? "bg-sky-500 text-white border-sky-600 border-b-4 border-b-sky-700 shadow-sm"
                : "bg-white text-[#27324A] border-slate-200 border-b-4 border-b-slate-300 hover:bg-sky-50"
            )}
          >
            {item.emoji && <span className="text-lg leading-none">{item.emoji}</span>}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
