import type { BilingualText } from "./types";

export interface StickerDef {
  id: string;
  emoji: string;
  name: BilingualText;
  starsRequired: number;
  bg: string;
}

export const STICKERS: StickerDef[] = [
  { id: "st-rocket", emoji: "🚀", name: { en: "Zoom Rocket", gu: "રોકેટ" }, starsRequired: 0, bg: "#DBEAFE" },
  { id: "st-rainbow", emoji: "🌈", name: { en: "Magic Rainbow", gu: "મેઘધનુષ" }, starsRequired: 5, bg: "#FCE7F3" },
  { id: "st-dino", emoji: "🦕", name: { en: "Friendly Dino", gu: "ડાયનોસોર" }, starsRequired: 10, bg: "#DCFCE7" },
  { id: "st-crown", emoji: "👑", name: { en: "Golden Crown", gu: "સોનેરી મુગટ" }, starsRequired: 20, bg: "#FEF3C7" },
  { id: "st-unicorn", emoji: "🦄", name: { en: "Star Unicorn", gu: "યુનિકોર્ન" }, starsRequired: 30, bg: "#F3E8FF" },
  { id: "st-trophy", emoji: "🏅", name: { en: "Hero Medal", gu: "હીરો મેડલ" }, starsRequired: 45, bg: "#FFEDD5" },
  { id: "st-planet", emoji: "🪐", name: { en: "Ring Planet", gu: "ગ્રહ" }, starsRequired: 60, bg: "#CFFAFE" },
  { id: "st-dragon", emoji: "🐉", name: { en: "Kind Dragon", gu: "ડ્રેગન" }, starsRequired: 80, bg: "#ECFDF5" },
];
