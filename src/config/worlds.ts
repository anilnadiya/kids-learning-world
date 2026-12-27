import type { BilingualText, ModuleId } from "@/data/types";

export interface WorldConfig {
  id: ModuleId | "stories";
  progressModule: ModuleId;
  progressCategory?: string; // When set, filters progress count by category (e.g. "stories" inside "gk")
  href: string;
  emoji: string;
  title: BilingualText;
  subtitle: BilingualText;
  gradient: string;
  barColor: string;
  border: string;
  softBg: string;
  goal: number;
  enabled: boolean;
}

/**
 * Single source of truth for all Learning Worlds.
 * Home Hub, Parent Dashboard progress bars, and automated route/SW tests
 * all derive directly from this registry.
 */
export const WORLDS: WorldConfig[] = [
  {
    id: "english",
    progressModule: "english",
    href: "/english",
    emoji: "🔤",
    title: { en: "English", gu: "અંગ્રેજી" },
    subtitle: { en: "ABC, Phonics & Words", gu: "ABC, ઉચ્ચાર અને શબ્દો" },
    gradient: "from-sky-400 to-blue-500",
    barColor: "bg-sky-500",
    border: "border-b-blue-700",
    softBg: "bg-sky-50",
    goal: 40,
    enabled: true,
  },
  {
    id: "gujarati",
    progressModule: "gujarati",
    href: "/gujarati",
    emoji: "અ",
    title: { en: "Gujarati", gu: "ગુજરાતી" },
    subtitle: { en: "Alphabets, Numbers & Words", gu: "કખગ, બારાખડી અને અંક" },
    gradient: "from-pink-400 to-rose-500",
    barColor: "bg-pink-500",
    border: "border-b-rose-700",
    softBg: "bg-pink-50",
    goal: 45,
    enabled: true,
  },
  {
    id: "math",
    progressModule: "math",
    href: "/math",
    emoji: "🧮",
    title: { en: "Maths", gu: "ગણિત" },
    subtitle: { en: "1–100, Sums & Shapes", gu: "૧–૧૦૦, સરવાળા અને ઘડિયા" },
    gradient: "from-violet-400 to-purple-500",
    barColor: "bg-violet-500",
    border: "border-b-purple-700",
    softBg: "bg-violet-50",
    goal: 36,
    enabled: true,
  },
  {
    id: "gk",
    progressModule: "gk",
    href: "/gk",
    emoji: "🌍",
    title: { en: "GK World", gu: "સામાન્ય જ્ઞાન" },
    subtitle: { en: "Animals, Nature & More", gu: "પ્રાણીઓ, પ્રકૃતિ અને વધુ" },
    gradient: "from-emerald-400 to-teal-500",
    barColor: "bg-emerald-500",
    border: "border-b-teal-700",
    softBg: "bg-emerald-50",
    goal: 36,
    enabled: true,
  },
  {
    id: "games",
    progressModule: "games",
    href: "/games",
    emoji: "🎮",
    title: { en: "Games", gu: "રમતો" },
    subtitle: { en: "Match, Sort & Puzzles", gu: "જોડકાં, પઝલ અને ક્વિઝ" },
    gradient: "from-amber-400 to-orange-500",
    barColor: "bg-amber-500",
    border: "border-b-orange-700",
    softBg: "bg-amber-50",
    goal: 5,
    enabled: true,
  },
  {
    id: "tracing",
    progressModule: "tracing",
    href: "/tracing",
    emoji: "✍️",
    title: { en: "Tracing", gu: "ઘૂંટવું" },
    subtitle: { en: "Write & Draw Letters", gu: "અક્ષરો અને અંકો લખો" },
    gradient: "from-fuchsia-400 to-pink-500",
    barColor: "bg-fuchsia-500",
    border: "border-b-pink-700",
    softBg: "bg-fuchsia-50",
    goal: 20,
    enabled: true,
  },
  {
    id: "stories",
    progressModule: "gk",
    progressCategory: "stories",
    href: "/stories",
    emoji: "📚",
    title: { en: "Stories & Rhymes", gu: "વાર્તાઓ અને ગીતો" },
    subtitle: { en: "Sing-alongs & Morals", gu: "બાળગીતો અને બોધવાર્તા" },
    gradient: "from-indigo-400 to-blue-500",
    barColor: "bg-indigo-500",
    border: "border-b-indigo-700",
    softBg: "bg-indigo-50",
    goal: 6,
    enabled: true,
  },
];

export function getEnabledWorlds(): WorldConfig[] {
  return WORLDS.filter((w) => w.enabled);
}
