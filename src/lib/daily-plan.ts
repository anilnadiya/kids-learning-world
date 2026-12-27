import type { ActivityRecord, BilingualText, GradeId, Medium, ModuleId } from "@/data/types";
import type { WorldConfig } from "@/config/worlds";
import { getTodayKey } from "@/lib/utils";

export interface DailyPlanTask {
  id: string;
  module: ModuleId;
  matchCategory?: string; // Optional category filter (e.g., "stories" inside "gk")
  href: string;
  emoji: string;
  title: BilingualText;
  hint: BilingualText;
  accentBg: string;
  accentBorder: string;
  completed: boolean;
}

interface TaskTemplate {
  id: string;
  module: ModuleId;
  matchCategory?: string;
  href: string;
  emoji: string;
  title: BilingualText;
  hint: BilingualText;
  accentBg: string;
  accentBorder: string;
}

const ENGLISH_TASKS_BY_GRADE: Record<GradeId, TaskTemplate[]> = {
  nursery: [
    {
      id: "en-nursery-abc",
      module: "english",
      href: "/english",
      emoji: "🔤",
      title: { en: "Tap 1 New Letter", gu: "૧ નવો અક્ષર શીખો" },
      hint: { en: "Listen with en-IN voice", gu: "અવાજ સાથે સાંભળો" },
      accentBg: "bg-sky-50",
      accentBorder: "border-sky-200",
    },
    {
      id: "en-nursery-count",
      module: "math",
      href: "/math",
      emoji: "🍎",
      title: { en: "Count & Tap Numbers", gu: "ગણતરી કરો" },
      hint: { en: "Numbers 1–10", gu: "અંક ૧–૧૦" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "en-nursery-trace",
      module: "tracing",
      href: "/tracing",
      emoji: "✍️",
      title: { en: "Trace a Big Letter", gu: "મોટો અક્ષર ઘૂંટો" },
      hint: { en: "Finger or mouse", gu: "આંગળીથી ઘૂંટો" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "en-nursery-gk",
      module: "gk",
      href: "/gk",
      emoji: "🦁",
      title: { en: "Explore Fruits & Animals", gu: "ફળ અને પ્રાણીઓ" },
      hint: { en: "Tap any picture", gu: "ચિત્ર પર ટેપ કરો" },
      accentBg: "bg-emerald-50",
      accentBorder: "border-emerald-200",
    },
  ],
  "jr-kg": [
    {
      id: "en-jr-phonics",
      module: "english",
      href: "/english",
      emoji: "🔊",
      title: { en: "Practice Phonics Sounds", gu: "ઉચ્ચાર સાંભળો" },
      hint: { en: "Use Listen & Slow", gu: "સાંભળો અને ધીમે" },
      accentBg: "bg-sky-50",
      accentBorder: "border-sky-200",
    },
    {
      id: "en-jr-math",
      module: "math",
      href: "/math",
      emoji: "🔢",
      title: { en: "Counting & Shapes", gu: "ગણતરી અને આકાર" },
      hint: { en: "Spot the pattern", gu: "પેટર્ન ઓળખો" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "en-jr-trace",
      module: "tracing",
      href: "/tracing",
      emoji: "✍️",
      title: { en: "Write 1 Letter or Number", gu: "૧ અક્ષર કે અંક લખો" },
      hint: { en: "Tracing Studio", gu: "લેખન સ્ટુડિયો" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "en-jr-game",
      module: "games",
      href: "/games",
      emoji: "🎮",
      title: { en: "Win 1 Learning Game", gu: "૧ રમત જીતો" },
      hint: { en: "Match or Sort", gu: "જોડકાં કે વર્ગીકરણ" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "sr-kg": [
    {
      id: "en-sr-cvc",
      module: "english",
      href: "/english",
      emoji: "🐱",
      title: { en: "Read CVC Words & Cursive", gu: "શબ્દો અને કર્સિવ" },
      hint: { en: "Sound out each letter", gu: "દરેક અક્ષર બોલો" },
      accentBg: "bg-sky-50",
      accentBorder: "border-sky-200",
    },
    {
      id: "en-sr-ops",
      module: "math",
      href: "/math",
      emoji: "➕",
      title: { en: "Add, Subtract & Compare", gu: "સરવાળા અને બાદબાકી" },
      hint: { en: "Visual star sums", gu: "ચિત્ર સાથે દાખલા" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "en-sr-story",
      module: "gk",
      matchCategory: "stories",
      href: "/stories",
      emoji: "📚",
      title: { en: "Listen to 1 Rhyme or Story", gu: "૧ વાર્તા સાંભળો" },
      hint: { en: "Try Slow mode too", gu: "ધીમો અવાજ અજમાવો" },
      accentBg: "bg-indigo-50",
      accentBorder: "border-indigo-200",
    },
    {
      id: "en-sr-puzzle",
      module: "games",
      href: "/games",
      emoji: "🧩",
      title: { en: "Solve a Word Puzzle", gu: "શબ્દ પઝલ ઉકેલો" },
      hint: { en: "Earn bonus stars", gu: "વધારાના તારા મેળવો" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "std-1": [
    {
      id: "en-std1-read",
      module: "english",
      href: "/english",
      emoji: "💬",
      title: { en: "Practice Reading Sentences", gu: "વાક્યો વાંચો" },
      hint: { en: "Listen · Slow · Repeat", gu: "સાંભળો અને ફરી બોલો" },
      accentBg: "bg-sky-50",
      accentBorder: "border-sky-200",
    },
    {
      id: "en-std1-tables",
      module: "math",
      href: "/math",
      emoji: "✖️",
      title: { en: "Compare & Times Tables", gu: "ઘડિયા અને સરખામણી" },
      hint: { en: "Tables 1–10 ready", gu: "૧–૧૦ ઘડિયા" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "en-std1-story",
      module: "gk",
      matchCategory: "stories",
      href: "/stories",
      emoji: "📖",
      title: { en: "Read 1 Moral Story", gu: "૧ બોધવાર્તા વાંચો" },
      hint: { en: "Read aloud carefully", gu: "મોટેથી વાંચો" },
      accentBg: "bg-indigo-50",
      accentBorder: "border-indigo-200",
    },
    {
      id: "en-std1-quiz",
      module: "games",
      href: "/games",
      emoji: "❓",
      title: { en: "Complete the Star Quiz", gu: "સ્ટાર ક્વિઝ રમો" },
      hint: { en: "Test what you learned", gu: "શીખેલું તપાસો" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "std-2": [],
  "std-3": [],
};

const GUJARATI_TASKS_BY_GRADE: Record<GradeId, TaskTemplate[]> = {
  nursery: [
    {
      id: "gu-nursery-swar",
      module: "gujarati",
      href: "/gujarati",
      emoji: "અ",
      title: { en: "Learn 1 Gujarati Vowel", gu: "૧ સ્વર શીખો (અ–અઃ)" },
      hint: { en: "Tap to hear", gu: "સાંભળવા ટેપ કરો" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "gu-nursery-count",
      module: "math",
      href: "/math",
      emoji: "🍎",
      title: { en: "Count Objects", gu: "વસ્તુઓ ગણો (૧–૧૦)" },
      hint: { en: "Fun counting", gu: "મજેદાર ગણતરી" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "gu-nursery-trace",
      module: "tracing",
      href: "/tracing",
      emoji: "✍️",
      title: { en: "Trace a Letter", gu: "અક્ષર ઘૂંટો" },
      hint: { en: "Pick Gujarati mode", gu: "ગુજરાતી પસંદ કરો" },
      accentBg: "bg-fuchsia-50",
      accentBorder: "border-fuchsia-200",
    },
    {
      id: "gu-nursery-gk",
      module: "gk",
      href: "/gk",
      emoji: "🐘",
      title: { en: "Discover Animals & Fruits", gu: "પ્રાણીઓ અને ફળો" },
      hint: { en: "Tap cards", gu: "કાર્ડ પર ટેપ કરો" },
      accentBg: "bg-emerald-50",
      accentBorder: "border-emerald-200",
    },
  ],
  "jr-kg": [
    {
      id: "gu-jr-vyanjan",
      module: "gujarati",
      href: "/gujarati",
      emoji: "ક",
      title: { en: "Practice Consonants", gu: "વ્યંજન શીખો (ક–જ્ઞ)" },
      hint: { en: "Tap & repeat", gu: "સાંભળો અને બોલો" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "gu-jr-math",
      module: "math",
      href: "/math",
      emoji: "🔢",
      title: { en: "Numbers & Shapes", gu: "અંક અને આકાર" },
      hint: { en: "૧–૨૦", gu: "૧–૨૦ અંક" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "gu-jr-trace",
      module: "tracing",
      href: "/tracing",
      emoji: "✍️",
      title: { en: "Writing Practice", gu: "લખવાનો મહાવરો" },
      hint: { en: "Trace 1 letter", gu: "૧ અક્ષર ઘૂંટો" },
      accentBg: "bg-fuchsia-50",
      accentBorder: "border-fuchsia-200",
    },
    {
      id: "gu-jr-game",
      module: "games",
      href: "/games",
      emoji: "🎮",
      title: { en: "Play Memory Match", gu: "જોડકાંની રમત રમો" },
      hint: { en: "Win 3 stars", gu: "૩ તારા જીતો" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "sr-kg": [
    {
      id: "gu-sr-bara",
      module: "gujarati",
      href: "/gujarati",
      emoji: "કા",
      title: { en: "Barakhadi Practice", gu: "બારાખડી વાંચો" },
      hint: { en: "12 matras", gu: "૧૨ માત્રાઓ" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "gu-sr-ops",
      module: "math",
      href: "/math",
      emoji: "➕",
      title: { en: "Add & Subtract", gu: "સરવાળા અને બાદબાકી" },
      hint: { en: "Step by step", gu: "સરળ દાખલા" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "gu-sr-story",
      module: "gk",
      matchCategory: "stories",
      href: "/stories",
      emoji: "🌙",
      title: { en: "Listen to a Rhyme", gu: "બાળગીત સાંભળો" },
      hint: { en: "Chanda Mama & more", gu: "ચાંદા મામા અને વધુ" },
      accentBg: "bg-indigo-50",
      accentBorder: "border-indigo-200",
    },
    {
      id: "gu-sr-game",
      module: "games",
      href: "/games",
      emoji: "🖼️",
      title: { en: "Picture Finder Game", gu: "ચિત્ર શોધો રમત" },
      hint: { en: "Earn stars", gu: "તારા મેળવો" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "std-1": [
    {
      id: "gu-std1-read",
      module: "gujarati",
      href: "/gujarati",
      emoji: "📖",
      title: { en: "Barakhadi & Reading", gu: "બારાખડી અને વાંચન" },
      hint: { en: "Read sentences", gu: "વાક્યો વાંચો" },
      accentBg: "bg-pink-50",
      accentBorder: "border-pink-200",
    },
    {
      id: "gu-std1-math",
      module: "math",
      href: "/math",
      emoji: "✖️",
      title: { en: "Compare & Tables", gu: "નાનું/મોટું અને ઘડિયા" },
      hint: { en: "૧–૧૦ ઘડિયા", gu: "૧–૧૦ ઘડિયા" },
      accentBg: "bg-violet-50",
      accentBorder: "border-violet-200",
    },
    {
      id: "gu-std1-story",
      module: "gk",
      matchCategory: "stories",
      href: "/stories",
      emoji: "📚",
      title: { en: "Read 1 Moral Story", gu: "૧ બોધવાર્તા વાંચો" },
      hint: { en: "With audio", gu: "અવાજ સાથે વાંચો" },
      accentBg: "bg-indigo-50",
      accentBorder: "border-indigo-200",
    },
    {
      id: "gu-std1-quiz",
      module: "games",
      href: "/games",
      emoji: "❓",
      title: { en: "Play Quiz", gu: "ક્વિઝ રમો" },
      hint: { en: "Score big!", gu: "વધુ સ્કોર કરો!" },
      accentBg: "bg-amber-50",
      accentBorder: "border-amber-200",
    },
  ],
  "std-2": [],
  "std-3": [],
};

export function getDailyPlan(
  grade: GradeId,
  medium: Medium,
  activities: readonly ActivityRecord[]
): DailyPlanTask[] {
  const bank = medium === "gu" ? GUJARATI_TASKS_BY_GRADE : ENGLISH_TASKS_BY_GRADE;
  const templates = bank[grade]?.length ? bank[grade] : bank["jr-kg"];

  const today = getTodayKey();
  const todayActivities = activities.filter((a) => a.timestamp.slice(0, 10) === today);

  return templates.map((tpl) => {
    const completed = todayActivities.some((a) => {
      if (a.module !== tpl.module) return false;
      if (tpl.matchCategory) return a.category === tpl.matchCategory;
      if (tpl.module === "gk" && a.category === "stories") return false;
      return true;
    });
    return { ...tpl, completed };
  });
}

/**
 * Reorders learning worlds so the active medium's primary curriculum appears first.
 */
export function getOrderedWorldsForMedium(
  worlds: readonly WorldConfig[],
  medium: Medium
): WorldConfig[] {
  const order =
    medium === "gu"
      ? ["gujarati", "math", "tracing", "gk", "stories", "games", "english"]
      : ["english", "math", "tracing", "gk", "stories", "games", "gujarati"];
  const rank = (id: string) => {
    const idx = order.indexOf(id);
    return idx === -1 ? 99 : idx;
  };
  return [...worlds].sort((a, b) => rank(a.id) - rank(b.id));
}
