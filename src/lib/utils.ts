import { clsx, type ClassValue } from "clsx";
import type { Medium } from "@/data/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const GUJARATI_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];

export function toGujaratiDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => GUJARATI_DIGITS[Number(d)] ?? d);
}

export function formatNumber(value: number | string, medium: Medium): string {
  return medium === "gu" ? toGujaratiDigits(value) : String(value);
}

export function getTodayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function computeNextStreak(lastActiveDate: string, currentStreak: number): number {
  const today = getTodayKey();
  if (lastActiveDate === today) return Math.max(1, currentStreak);

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getTodayKey(yesterdayDate);

  if (lastActiveDate === yesterday) return Math.max(1, currentStreak) + 1;
  return 1;
}

export function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function shuffle<T>(list: readonly T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandom<T>(list: readonly T[], count: number): T[] {
  return shuffle(list).slice(0, count);
}

export function formatRelativeDate(iso: string, medium: Medium): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const diffMin = Math.floor((now.getTime() - date.getTime()) / 60000);
  if (diffMin < 1) return medium === "gu" ? "હમણાં જ" : "Just now";
  if (diffMin < 60) {
    return medium === "gu"
      ? `${toGujaratiDigits(diffMin)} મિનિટ પહેલાં`
      : `${diffMin}m ago`;
  }
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) {
    return medium === "gu"
      ? `${toGujaratiDigits(diffHr)} કલાક પહેલાં`
      : `${diffHr}h ago`;
  }
  return date.toLocaleDateString(medium === "gu" ? "gu-IN" : "en-IN", {
    day: "numeric",
    month: "short",
  });
}
