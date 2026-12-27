import type { BilingualText } from "./types";

/* ---------------- ENGLISH STANDARD 1 ---------------- */

export interface SightWordItem {
  id: string;
  word: string;
  sentence: string;
  emoji: string;
}

export const STD1_SIGHT_WORDS: SightWordItem[] = [
  { id: "sw-always", word: "always", sentence: "Always speak kindly to everyone.", emoji: "💛" },
  { id: "sw-because", word: "because", sentence: "I smile because I love learning.", emoji: "😊" },
  { id: "sw-before", word: "before", sentence: "Wash your hands before eating.", emoji: "🧼" },
  { id: "sw-clean", word: "clean", sentence: "Keep your school desk clean.", emoji: "✨" },
  { id: "sw-every", word: "every", sentence: "I read a book every evening.", emoji: "📖" },
  { id: "sw-friend", word: "friend", sentence: "A good friend always helps.", emoji: "🤝" },
  { id: "sw-green", word: "green", sentence: "The garden grass is green.", emoji: "🌿" },
  { id: "sw-happy", word: "happy", sentence: "We feel happy when we share.", emoji: "🎉" },
  { id: "sw-laugh", word: "laugh", sentence: "Funny stories make us laugh.", emoji: "😄" },
  { id: "sw-little", word: "little", sentence: "A little sparrow sat on a branch.", emoji: "🐦" },
  { id: "sw-please", word: "please", sentence: "Please pass me the water bottle.", emoji: "🙏" },
  { id: "sw-thank", word: "thank you", sentence: "Say thank you after receiving help.", emoji: "💐" },
];

export interface OppositePair {
  id: string;
  left: string;
  right: string;
  leftEmoji: string;
  rightEmoji: string;
}

export const STD1_EN_OPPOSITES: OppositePair[] = [
  { id: "opp-big", left: "Big", right: "Small", leftEmoji: "🐘", rightEmoji: "🐭" },
  { id: "opp-hot", left: "Hot", right: "Cold", leftEmoji: "☀️", rightEmoji: "🧊" },
  { id: "opp-happy", left: "Happy", right: "Sad", leftEmoji: "😊", rightEmoji: "😢" },
  { id: "opp-fast", left: "Fast", right: "Slow", leftEmoji: "🐇", rightEmoji: "🐢" },
  { id: "opp-day", left: "Day", right: "Night", leftEmoji: "🌤️", rightEmoji: "🌙" },
  { id: "opp-up", left: "Up", right: "Down", leftEmoji: "⬆️", rightEmoji: "⬇️" },
  { id: "opp-tall", left: "Tall", right: "Short", leftEmoji: "🦒", rightEmoji: "🐕" },
  { id: "opp-open", left: "Open", right: "Closed", leftEmoji: "📖", rightEmoji: "📕" },
  { id: "opp-full", left: "Full", right: "Empty", leftEmoji: "🥛", rightEmoji: "🫙" },
  { id: "opp-wet", left: "Wet", right: "Dry", leftEmoji: "🌧️", rightEmoji: "🏜️" },
];

export interface RhymeFamily {
  id: string;
  sound: string;
  words: string[];
  emoji: string;
  color: string;
}

export const STD1_RHYMES: RhymeFamily[] = [
  { id: "rh-at", sound: "-at", words: ["Cat", "Bat", "Hat", "Mat"], emoji: "🐱", color: "#0EA5E9" },
  { id: "rh-un", sound: "-un", words: ["Sun", "Run", "Fun", "Bun"], emoji: "☀️", color: "#F59E0B" },
  { id: "rh-all", sound: "-all", words: ["Ball", "Tall", "Call", "Wall"], emoji: "⚽", color: "#10B981" },
  { id: "rh-ee", sound: "-ee", words: ["Bee", "Tree", "See", "Free"], emoji: "🌳", color: "#22C55E" },
  { id: "rh-ar", sound: "-ar", words: ["Star", "Car", "Far", "Jar"], emoji: "⭐", color: "#8B5CF6" },
  { id: "rh-oat", sound: "-oat", words: ["Boat", "Coat", "Goat", "Float"], emoji: "⛵", color: "#EC4899" },
];

/* ---------------- GUJARATI STANDARD 1 ---------------- */

export const STD1_GU_OPPOSITES: OppositePair[] = [
  { id: "go-1", left: "મોટું", right: "નાનું", leftEmoji: "🐘", rightEmoji: "🐭" },
  { id: "go-2", left: "ગરમ", right: "ઠંડું", leftEmoji: "☕", rightEmoji: "🧊" },
  { id: "go-3", left: "દિવસ", right: "રાત", leftEmoji: "☀️", rightEmoji: "🌙" },
  { id: "go-4", left: "ખુશ", right: "ઉદાસ", leftEmoji: "😊", rightEmoji: "😢" },
  { id: "go-5", left: "ઊંચું", right: "નીચું", leftEmoji: "🦒", rightEmoji: "🐢" },
  { id: "go-6", left: "નવું", right: "જૂનું", leftEmoji: "✨", rightEmoji: "📜" },
  { id: "go-7", left: "ઝડપી", right: "ધીમું", leftEmoji: "🐇", rightEmoji: "🐌" },
  { id: "go-8", left: "મીઠું", right: "કડવું", leftEmoji: "🥭", rightEmoji: "🥒" },
  { id: "go-9", left: "ભારે", right: "હલકું", leftEmoji: "🪨", rightEmoji: "🪶" },
  { id: "go-10", left: "અંદર", right: "બહાર", leftEmoji: "🏠", rightEmoji: "🌳" },
];

export interface SynonymItem {
  id: string;
  word: string;
  meaning: string;
  emoji: string;
}

export const STD1_GU_SYNONYMS: SynonymItem[] = [
  { id: "gs-1", word: "સૂર્ય", meaning: "રવિ, ભાસ્કર", emoji: "☀️" },
  { id: "gs-2", word: "ચંદ્ર", meaning: "શશી, સોમ", emoji: "🌙" },
  { id: "gs-3", word: "પાણી", meaning: "જળ, નીર", emoji: "💧" },
  { id: "gs-4", word: "ફૂલ", meaning: "પુષ્પ, સુમન", emoji: "🌸" },
  { id: "gs-5", word: "ઘર", meaning: "ગૃહ, નિવાસ", emoji: "🏠" },
  { id: "gs-6", word: "પક્ષી", meaning: "ખગ, વિહગ", emoji: "🐦" },
  { id: "gs-7", word: "મિત્ર", meaning: "દોસ્ત, સખા", emoji: "🤝" },
  { id: "gs-8", word: "ઝાડ", meaning: "વૃક્ષ, તરુ", emoji: "🌳" },
];

export interface JodaksharItem {
  id: string;
  word: string;
  split: string;
  emoji: string;
}

export const STD1_GU_JODAKSHAR: JodaksharItem[] = [
  { id: "gj-1", word: "મિત્ર", split: "મિ + ત્ + ર", emoji: "🤝" },
  { id: "gj-2", word: "સૂર્ય", split: "સૂ + ર્ + ય", emoji: "☀️" },
  { id: "gj-3", word: "ચંદ્ર", split: "ચં + દ્ + ર", emoji: "🌙" },
  { id: "gj-4", word: "પ્રેમ", split: "પ્ + રે + મ", emoji: "💛" },
  { id: "gj-5", word: "વિદ્યા", split: "વિ + દ્ + યા", emoji: "📚" },
  { id: "gj-6", word: "શબ્દ", split: "શ + બ્ + દ", emoji: "💬" },
  { id: "gj-7", word: "નમસ્તે", split: "ન + મ + સ્ + તે", emoji: "🙏" },
  { id: "gj-8", word: "પૃથ્વી", split: "પૃ + થ્ + વી", emoji: "🌍" },
];

/* ---------------- MATHS STANDARD 1 ---------------- */

export interface CurrencyItem {
  value: number;
  kind: "coin" | "note";
  color: string;
  border: string;
  label: BilingualText;
}

export const INDIAN_CURRENCY: CurrencyItem[] = [
  { value: 1, kind: "coin", color: "#E2E8F0", border: "#94A3B8", label: { en: "₹1 Coin", gu: "₹૧ સિક્કો" } },
  { value: 2, kind: "coin", color: "#E2E8F0", border: "#64748B", label: { en: "₹2 Coin", gu: "₹૨ સિક્કો" } },
  { value: 5, kind: "coin", color: "#FEF3C7", border: "#D97706", label: { en: "₹5 Coin", gu: "₹૫ સિક્કો" } },
  { value: 10, kind: "note", color: "#FFEDD5", border: "#C2410C", label: { en: "₹10 Note", gu: "₹૧૦ નોટ" } },
  { value: 20, kind: "note", color: "#FEF9C3", border: "#A16207", label: { en: "₹20 Note", gu: "₹૨૦ નોટ" } },
  { value: 50, kind: "note", color: "#CFFAFE", border: "#0E7490", label: { en: "₹50 Note", gu: "₹૫૦ નોટ" } },
  { value: 100, kind: "note", color: "#EDE9FE", border: "#6D28D9", label: { en: "₹100 Note", gu: "₹૧૦૦ નોટ" } },
];

export interface ShopQuestion {
  id: string;
  itemA: { emoji: string; name: BilingualText; price: number };
  itemB: { emoji: string; name: BilingualText; price: number };
  total: number;
  options: number[];
}

export const SHOP_QUESTIONS: ShopQuestion[] = [
  {
    id: "shop-1",
    itemA: { emoji: "✏️", name: { en: "Pencil", gu: "પેન્સિલ" }, price: 5 },
    itemB: { emoji: "🧽", name: { en: "Eraser", gu: "રબર" }, price: 5 },
    total: 10,
    options: [5, 10, 15, 20],
  },
  {
    id: "shop-2",
    itemA: { emoji: "🍎", name: { en: "Apple", gu: "સફરજન" }, price: 10 },
    itemB: { emoji: "🍌", name: { en: "Banana", gu: "કેળું" }, price: 5 },
    total: 15,
    options: [10, 15, 20, 25],
  },
  {
    id: "shop-3",
    itemA: { emoji: "📓", name: { en: "Notebook", gu: "નોટબુક" }, price: 20 },
    itemB: { emoji: "🖊️", name: { en: "Pen", gu: "પેન" }, price: 10 },
    total: 30,
    options: [20, 25, 30, 40],
  },
  {
    id: "shop-4",
    itemA: { emoji: "🧃", name: { en: "Juice", gu: "રસ" }, price: 20 },
    itemB: { emoji: "🍪", name: { en: "Cookies", gu: "બિસ્કિટ" }, price: 20 },
    total: 40,
    options: [30, 35, 40, 50],
  },
];
