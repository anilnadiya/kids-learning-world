export interface MatraForm {
  sign: string;
  label: string;
  translit: string;
  color: string;
}

export const GUJARATI_MATRAS: MatraForm[] = [
  { sign: "", label: "અ", translit: "a", color: "#EC4899" },
  { sign: "ા", label: "આ", translit: "aa", color: "#EF4444" },
  { sign: "િ", label: "ઇ", translit: "i", color: "#F97316" },
  { sign: "ી", label: "ઈ", translit: "ee", color: "#F59E0B" },
  { sign: "ુ", label: "ઉ", translit: "u", color: "#10B981" },
  { sign: "ૂ", label: "ઊ", translit: "oo", color: "#0D9488" },
  { sign: "ે", label: "એ", translit: "e", color: "#0EA5E9" },
  { sign: "ૈ", label: "ઐ", translit: "ai", color: "#3B82F6" },
  { sign: "ો", label: "ઓ", translit: "o", color: "#6366F1" },
  { sign: "ૌ", label: "ઔ", translit: "au", color: "#8B5CF6" },
  { sign: "ં", label: "અં", translit: "am", color: "#A855F7" },
  { sign: "ઃ", label: "અઃ", translit: "ah", color: "#D946EF" },
];

export interface BarakhadiBase {
  char: string;
  baseSound: string;
}

export const BARAKHADI_CONSONANTS: BarakhadiBase[] = [
  { char: "ક", baseSound: "k" },
  { char: "ખ", baseSound: "kh" },
  { char: "ગ", baseSound: "g" },
  { char: "ઘ", baseSound: "gh" },
  { char: "ચ", baseSound: "ch" },
  { char: "છ", baseSound: "chh" },
  { char: "જ", baseSound: "j" },
  { char: "ઝ", baseSound: "jh" },
  { char: "ટ", baseSound: "t" },
  { char: "ડ", baseSound: "d" },
  { char: "ત", baseSound: "t" },
  { char: "દ", baseSound: "d" },
  { char: "ન", baseSound: "n" },
  { char: "પ", baseSound: "p" },
  { char: "ફ", baseSound: "ph" },
  { char: "બ", baseSound: "b" },
  { char: "ભ", baseSound: "bh" },
  { char: "મ", baseSound: "m" },
  { char: "ય", baseSound: "y" },
  { char: "ર", baseSound: "r" },
  { char: "લ", baseSound: "l" },
  { char: "વ", baseSound: "v" },
  { char: "શ", baseSound: "sh" },
  { char: "સ", baseSound: "s" },
  { char: "હ", baseSound: "h" },
];

export function buildBarakhadiRow(base: BarakhadiBase) {
  return GUJARATI_MATRAS.map((m) => ({
    combined: `${base.char}${m.sign}`,
    matraLabel: m.label,
    translit: `${base.baseSound}${m.translit}`,
    color: m.color,
  }));
}
