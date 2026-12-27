import type { BilingualText, ModuleId } from "./types";

export interface AchievementStats {
  stars: number;
  streakDays: number;
  completedCount: number;
  byModule: Record<ModuleId, number>;
}

export interface AchievementDef {
  id: string;
  emoji: string;
  title: BilingualText;
  description: BilingualText;
  color: string;
  check: (stats: AchievementStats) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "first-step",
    emoji: "🌱",
    title: { en: "First Step", gu: "પહેલું પગલું" },
    description: { en: "Complete your very first activity!", gu: "તમારી પહેલી પ્રવૃત્તિ પૂરી કરો!" },
    color: "#34D399",
    check: (s) => s.completedCount >= 1,
  },
  {
    id: "star-collector",
    emoji: "⭐",
    title: { en: "Star Collector", gu: "તારા સંગ્રાહક" },
    description: { en: "Earn 10 shiny stars!", gu: "૧૦ ચમકતા તારા મેળવો!" },
    color: "#FBBF24",
    check: (s) => s.stars >= 10,
  },
  {
    id: "super-star",
    emoji: "🌟",
    title: { en: "Super Star", gu: "સુપર સ્ટાર" },
    description: { en: "Earn 30 shiny stars!", gu: "૩૦ ચમકતા તારા મેળવો!" },
    color: "#F59E0B",
    check: (s) => s.stars >= 30,
  },
  {
    id: "star-champion",
    emoji: "🏆",
    title: { en: "Champion", gu: "ચેમ્પિયન" },
    description: { en: "Earn 75 stars — wow!", gu: "૭૫ તારા મેળવો — વાહ!" },
    color: "#F97316",
    check: (s) => s.stars >= 75,
  },
  {
    id: "english-explorer",
    emoji: "🔤",
    title: { en: "ABC Explorer", gu: "ABC શોધક" },
    description: { en: "Complete 5 English lessons.", gu: "૫ અંગ્રેજી પાઠ પૂરા કરો." },
    color: "#38BDF8",
    check: (s) => s.byModule.english >= 5,
  },
  {
    id: "gujarati-buddy",
    emoji: "અ",
    title: { en: "Gujarati Friend", gu: "ગુજરાતી મિત્ર" },
    description: { en: "Complete 5 Gujarati lessons.", gu: "૫ ગુજરાતી પાઠ પૂરા કરો." },
    color: "#EC4899",
    check: (s) => s.byModule.gujarati >= 5,
  },
  {
    id: "math-wizard",
    emoji: "🧮",
    title: { en: "Math Wizard", gu: "ગણિત જાદુગર" },
    description: { en: "Complete 5 Math activities.", gu: "૫ ગણિત પ્રવૃત્તિઓ પૂરી કરો." },
    color: "#8B5CF6",
    check: (s) => s.byModule.math >= 5,
  },
  {
    id: "gk-genius",
    emoji: "🌍",
    title: { en: "Curious Mind", gu: "જિજ્ઞાસુ મન" },
    description: { en: "Explore 5 General Knowledge topics.", gu: "૫ સામાન્ય જ્ઞાન વિષયો શીખો." },
    color: "#10B981",
    check: (s) => s.byModule.gk >= 5,
  },
  {
    id: "artist-hand",
    emoji: "✍️",
    title: { en: "Little Artist", gu: "નાનો કલાકાર" },
    description: { en: "Trace 3 letters or numbers.", gu: "૩ અક્ષરો કે અંકો ઘૂંટો." },
    color: "#F472B6",
    check: (s) => s.byModule.tracing >= 3,
  },
  {
    id: "game-hero",
    emoji: "🎮",
    title: { en: "Game Hero", gu: "ગેમ હીરો" },
    description: { en: "Win 3 fun learning games.", gu: "૩ મજેદાર રમતો જીતો." },
    color: "#6366F1",
    check: (s) => s.byModule.games >= 3,
  },
  {
    id: "streak-3",
    emoji: "🔥",
    title: { en: "3-Day Streak", gu: "૩ દિવસની ધારા" },
    description: { en: "Learn 3 days in a row!", gu: "સતત ૩ દિવસ શીખો!" },
    color: "#EF4444",
    check: (s) => s.streakDays >= 3,
  },
  {
    id: "all-rounder",
    emoji: "👑",
    title: { en: "All-Rounder", gu: "ઓલ-રાઉન્ડર" },
    description: { en: "Try every learning world!", gu: "દરેક શીખવાની દુનિયા અજમાવો!" },
    color: "#EAB308",
    check: (s) =>
      s.byModule.english >= 1 &&
      s.byModule.gujarati >= 1 &&
      s.byModule.math >= 1 &&
      s.byModule.gk >= 1 &&
      s.byModule.games >= 1 &&
      s.byModule.tracing >= 1,
  },
];
