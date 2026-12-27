import type { BilingualText } from "./types";

const ONES_EN = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen",
];
const TENS_EN = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

export function numberToEnglishWord(n: number): string {
  if (n === 0) return "Zero";
  if (n === 100) return "One Hundred";
  if (n < 20) return ONES_EN[n] ?? String(n);
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS_EN[t] : `${TENS_EN[t]} ${ONES_EN[o]}`;
}

const GU_NUM_WORDS: Record<number, string> = {
  0: "શૂન્ય", 1: "એક", 2: "બે", 3: "ત્રણ", 4: "ચાર", 5: "પાંચ", 6: "છ", 7: "સાત", 8: "આઠ", 9: "નવ", 10: "દસ",
  11: "અગિયાર", 12: "બાર", 13: "તેર", 14: "ચૌદ", 15: "પંદર", 16: "સોળ", 17: "સત્તર", 18: "અઢાર", 19: "ઓગણીસ", 20: "વીસ",
  21: "એકવીસ", 22: "બાવીસ", 23: "તેવીસ", 24: "ચોવીસ", 25: "પચીસ", 26: "છવ્વીસ", 27: "સત્તાવીસ", 28: "અઠ્ઠાવીસ", 29: "ઓગણત્રીસ", 30: "ત્રીસ",
  31: "એકત્રીસ", 32: "બત્રીસ", 33: "તેત્રીસ", 34: "ચોત્રીસ", 35: "પાંત્રીસ", 36: "છત્રીસ", 37: "સાડત્રીસ", 38: "આડત્રીસ", 39: "ઓગણચાલીસ", 40: "ચાલીસ",
  41: "એકતાલીસ", 42: "બેતાલીસ", 43: "તેતાલીસ", 44: "ચુમ્માલીસ", 45: "પિસ્તાલીસ", 46: "છેતાલીસ", 47: "સુડતાલીસ", 48: "અડતાલીસ", 49: "ઓગણપચાસ", 50: "પચાસ",
  51: "એકાવન", 52: "બાવન", 53: "તેપન", 54: "ચોપન", 55: "પંચાવન", 56: "છપ્પન", 57: "સત્તાવન", 58: "અઠ્ઠાવન", 59: "ઓગણસાઠ", 60: "સાઠ",
  61: "એકસઠ", 62: "બાસઠ", 63: "તેસઠ", 64: "ચોસઠ", 65: "પાંસઠ", 66: "છાસઠ", 67: "સડસઠ", 68: "અડસઠ", 69: "અગણોસિત્તેર", 70: "સિત્તેર",
  71: "એકોતેર", 72: "બોતેર", 73: "તોતેર", 74: "ચુમ્મોતેર", 75: "પંચોતેર", 76: "છોતેર", 77: "સિત્યોતેર", 78: "ઇઠ્યોતેર", 79: "ઓગણએંસી", 80: "એંસી",
  81: "એક્યાસી", 82: "બ્યાસી", 83: "ત્યાસી", 84: "ચોર્યાસી", 85: "પંચાસી", 86: "છ્યાસી", 87: "સિત્યાસી", 88: "ઇઠ્યાસી", 89: "નેવ્યાસી", 90: "નેવું",
  91: "એકાણું", 92: "બાણું", 93: "તાણું", 94: "ચોરાણું", 95: "પંચાણું", 96: "છન્નું", 97: "સત્તાણું", 98: "અઠ્ઠાણું", 99: "નવ્વાણું", 100: "સો",
};

export function numberToGujaratiWord(n: number): string {
  return GU_NUM_WORDS[n] ?? String(n);
}

export const COUNTING_EMOJIS = ["🍎", "⭐", "🎈", "🍓", "🦋", "🌼", "🍪", "🦆", "🧁", "🍊"];

export interface ShapeDef {
  id: string;
  name: BilingualText;
  sides: number;
  color: string;
  example: BilingualText;
}

export const SHAPES: ShapeDef[] = [
  { id: "circle", name: { en: "Circle", gu: "વર્તુળ" }, sides: 0, color: "#EF4444", example: { en: "Like a ball or sun", gu: "દડા કે સૂર્ય જેવું" } },
  { id: "square", name: { en: "Square", gu: "ચોરસ" }, sides: 4, color: "#3B82F6", example: { en: "Like a window or tile", gu: "બારી કે લાદી જેવું" } },
  { id: "triangle", name: { en: "Triangle", gu: "ત્રિકોણ" }, sides: 3, color: "#10B981", example: { en: "Like a pizza slice", gu: "પીઝાના ટુકડા જેવું" } },
  { id: "rectangle", name: { en: "Rectangle", gu: "લંબચોરસ" }, sides: 4, color: "#F59E0B", example: { en: "Like a book or door", gu: "પુસ્તક કે દરવાજા જેવું" } },
  { id: "star", name: { en: "Star", gu: "તારો" }, sides: 5, color: "#EAB308", example: { en: "Shines in the night sky", gu: "રાત્રે આકાશમાં ચમકે છે" } },
  { id: "heart", name: { en: "Heart", gu: "હૃદય" }, sides: 0, color: "#EC4899", example: { en: "Symbol of love", gu: "પ્રેમનું પ્રતીક" } },
  { id: "oval", name: { en: "Oval", gu: "અંડાકાર" }, sides: 0, color: "#8B5CF6", example: { en: "Like an egg", gu: "ઈંડા જેવું" } },
  { id: "diamond", name: { en: "Diamond", gu: "હીરાકાર" }, sides: 4, color: "#06B6D4", example: { en: "Like a kite", gu: "પતંગ જેવું" } },
];

export interface PatternQuestion {
  id: string;
  sequence: string[];
  answer: string;
  options: string[];
  hint: BilingualText;
}

export const PATTERNS: PatternQuestion[] = [
  { id: "p1", sequence: ["🍎", "🍌", "🍎", "🍌", "🍎"], answer: "🍌", options: ["🍌", "🍇", "🍓"], hint: { en: "Apple, Banana, repeat!", gu: "સફરજન, કેળું, ફરીથી!" } },
  { id: "p2", sequence: ["🔴", "🔵", "🔵", "🔴", "🔵"], answer: "🔵", options: ["🟢", "🔵", "🔴"], hint: { en: "One red, two blue!", gu: "એક લાલ, બે વાદળી!" } },
  { id: "p3", sequence: ["⭐", "🌙", "⭐", "🌙", "⭐"], answer: "🌙", options: ["☀️", "🌙", "☁️"], hint: { en: "Star, Moon, Star, Moon...", gu: "તારો, ચંદ્ર, તારો, ચંદ્ર..." } },
  { id: "p4", sequence: ["🐶", "🐱", "🐸", "🐶", "🐱"], answer: "🐸", options: ["🐸", "🦁", "🐰"], hint: { en: "Dog, Cat, Frog, repeat!", gu: "કૂતરો, બિલાડી, દેડકો!" } },
  { id: "p5", sequence: ["🟩", "🟨", "🟩", "🟨", "🟩"], answer: "🟨", options: ["🟥", "🟨", "🟦"], hint: { en: "Green, Yellow, repeat!", gu: "લીલો, પીળો, ફરીથી!" } },
  { id: "p6", sequence: ["🚗", "🚗", "🚌", "🚗", "🚗"], answer: "🚌", options: ["🚗", "🚌", "✈️"], hint: { en: "Two cars, then a bus!", gu: "બે કાર, પછી એક બસ!" } },
];
