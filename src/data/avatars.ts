import type { BilingualText } from "./types";

export interface AvatarOption {
  id: string;
  emoji: string;
  name: BilingualText;
  bg: string;
  border: string;
}

export const AVATARS: AvatarOption[] = [
  { id: "lion", emoji: "🦁", name: { en: "Sunny Lion", gu: "સિંહ" }, bg: "#FEF3C7", border: "#F59E0B" },
  { id: "bunny", emoji: "🐰", name: { en: "Happy Bunny", gu: "સસલું" }, bg: "#FCE7F3", border: "#EC4899" },
  { id: "panda", emoji: "🐼", name: { en: "Clever Panda", gu: "પાંડા" }, bg: "#E0F2FE", border: "#0EA5E9" },
  { id: "elephant", emoji: "🐘", name: { en: "Gentle Jumbo", gu: "હાથી" }, bg: "#EDE9FE", border: "#8B5CF6" },
  { id: "owl", emoji: "🦉", name: { en: "Wise Owl", gu: "ઘુવડ" }, bg: "#DCFCE7", border: "#10B981" },
  { id: "fox", emoji: "🦊", name: { en: "Smart Fox", gu: "શિયાળ" }, bg: "#FFEDD5", border: "#F97316" },
  { id: "dolphin", emoji: "🐬", name: { en: "Splashy", gu: "ડોલ્ફિન" }, bg: "#CFFAFE", border: "#06B6D4" },
  { id: "unicorn", emoji: "🦄", name: { en: "Starlight", gu: "યુનિકોર્ન" }, bg: "#F3E8FF", border: "#A855F7" },
];

export interface ThemeColorOption {
  id: string;
  hex: string;
  soft: string;
  dark: string;
}

export const THEME_COLORS: ThemeColorOption[] = [
  { id: "sky", hex: "#0EA5E9", soft: "#E0F2FE", dark: "#0369A1" },
  { id: "berry", hex: "#EC4899", soft: "#FCE7F3", dark: "#BE185D" },
  { id: "meadow", hex: "#10B981", soft: "#D1FAE5", dark: "#047857" },
  { id: "mango", hex: "#F59E0B", soft: "#FEF3C7", dark: "#B45309" },
  { id: "grape", hex: "#8B5CF6", soft: "#EDE9FE", dark: "#6D28D9" },
  { id: "coral", hex: "#F97316", soft: "#FFEDD5", dark: "#C2410C" },
];

export function getAvatar(avatarId: string): AvatarOption {
  return AVATARS.find((a) => a.id === avatarId) ?? AVATARS[0];
}
