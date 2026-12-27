export type Medium = "en" | "gu";

export type GradeId =
  | "nursery"
  | "jr-kg"
  | "sr-kg"
  | "std-1"
  | "std-2"
  | "std-3";

export type ModuleId =
  | "english"
  | "gujarati"
  | "math"
  | "gk"
  | "games"
  | "tracing";

export interface BilingualText {
  en: string;
  gu: string;
}

export interface GradeMeta {
  id: GradeId;
  label: BilingualText;
  ageRange: string;
  enabled: boolean; // Future Std 1-3 ready to flip on!
  emoji: string;
  color: string;
}

export const GRADES: GradeMeta[] = [
  {
    id: "nursery",
    label: { en: "Nursery", gu: "નર્સરી" },
    ageRange: "3–4 yrs",
    enabled: true,
    emoji: "🌱",
    color: "#34D399",
  },
  {
    id: "jr-kg",
    label: { en: "Junior KG", gu: "જુનિયર કે.જી." },
    ageRange: "4–5 yrs",
    enabled: true,
    emoji: "🌻",
    color: "#FBBF24",
  },
  {
    id: "sr-kg",
    label: { en: "Senior KG", gu: "સિનિયર કે.જી." },
    ageRange: "5–6 yrs",
    enabled: true,
    emoji: "🚀",
    color: "#60A5FA",
  },
  {
    id: "std-1",
    label: { en: "Standard 1", gu: "ધોરણ ૧" },
    ageRange: "6–7 yrs",
    enabled: true,
    emoji: "📚",
    color: "#A78BFA",
  },
  {
    id: "std-2",
    label: { en: "Standard 2", gu: "ધોરણ ૨" },
    ageRange: "7–8 yrs",
    enabled: false,
    emoji: "🔬",
    color: "#F472B6",
  },
  {
    id: "std-3",
    label: { en: "Standard 3", gu: "ધોરણ ૩" },
    ageRange: "8–9 yrs",
    enabled: false,
    emoji: "🌍",
    color: "#38BDF8",
  },
];

export interface ChildProfile {
  id: string;
  name: string;
  avatarId: string;
  themeColor: string;
  medium: Medium;
  grade: GradeId;
  stars: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface ProgressRecord {
  id: string; // `${profileId}:${module}:${itemId}`
  profileId: string;
  module: ModuleId;
  category: string;
  itemId: string;
  completed: boolean;
  score: number;
  bestScore: number;
  starsEarned: number;
  attempts: number;
  updatedAt: string;
}

export interface ActivityRecord {
  id: string;
  profileId: string;
  module: ModuleId;
  category: string;
  title: string;
  starsEarned: number;
  timestamp: string;
}

export interface AchievementRecord {
  id: string; // `${profileId}:${badgeId}`
  profileId: string;
  badgeId: string;
  unlockedAt: string;
}

export interface AppSettings {
  key: "app";
  activeProfileId: string | null;
  soundEnabled: boolean;
  speechEnabled: boolean;
  speechRate: number;
  preferredEnglishVoiceURI?: string;
  reducedMotion: boolean;
  updatedAt: string;
}

export interface SyncQueueItem {
  id: string;
  entityType: "profile" | "progress" | "achievement" | "activity";
  entityId: string;
  operation: "upsert" | "delete";
  payload: string; // JSON string
  createdAt: string;
  synced: number; // 0 = false, 1 = true (Dexie indexed boolean friendly)
}

export interface CurriculumItem {
  id: string;
  emoji: string;
  en: string;
  gu: string;
  pronunciationEn?: string;
  pronunciationGu?: string;
  transliteration?: string;
  fact?: BilingualText;
  color?: string;
  grades: GradeId[];
}
