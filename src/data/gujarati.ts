export interface GujaratiLetter {
  id: string;
  char: string;
  transliteration: string;
  word: string;
  meaningEn: string;
  emoji: string;
  color: string;
}

export const GUJARATI_VOWELS: GujaratiLetter[] = [
  { id: "swar-a", char: "અ", transliteration: "a", word: "અનાનસ", meaningEn: "Pineapple", emoji: "🍍", color: "#F59E0B" },
  { id: "swar-aa", char: "આ", transliteration: "aa", word: "આગગાડી", meaningEn: "Train", emoji: "🚂", color: "#EF4444" },
  { id: "swar-i", char: "ઇ", transliteration: "i", word: "ઇમારત", meaningEn: "Building", emoji: "🏢", color: "#3B82F6" },
  { id: "swar-ii", char: "ઈ", transliteration: "ee", word: "ઈંડા", meaningEn: "Egg", emoji: "🥚", color: "#EAB308" },
  { id: "swar-u", char: "ઉ", transliteration: "u", word: "ઉંદર", meaningEn: "Mouse", emoji: "🐭", color: "#8B5CF6" },
  { id: "swar-uu", char: "ઊ", transliteration: "oo", word: "ઊંટ", meaningEn: "Camel", emoji: "🐪", color: "#D97706" },
  { id: "swar-ru", char: "ઋ", transliteration: "ru", word: "ઋષિ", meaningEn: "Sage", emoji: "🧘", color: "#F97316" },
  { id: "swar-e", char: "એ", transliteration: "e", word: "એક", meaningEn: "One", emoji: "1️⃣", color: "#10B981" },
  { id: "swar-ai", char: "ઐ", transliteration: "ai", word: "ઐરાવત", meaningEn: "White Elephant", emoji: "🐘", color: "#6366F1" },
  { id: "swar-o", char: "ઓ", transliteration: "o", word: "ઓશીકું", meaningEn: "Pillow", emoji: "🛏️", color: "#EC4899" },
  { id: "swar-au", char: "ઔ", transliteration: "au", word: "ઔષધ", meaningEn: "Medicine", emoji: "🌿", color: "#059669" },
  { id: "swar-am", char: "અં", transliteration: "am", word: "અંગૂઠો", meaningEn: "Thumb", emoji: "👍", color: "#0EA5E9" },
  { id: "swar-ah", char: "અઃ", transliteration: "ah", word: "નમઃ", meaningEn: "Salute", emoji: "🙏", color: "#A855F7" },
];

export const GUJARATI_CONSONANTS: GujaratiLetter[] = [
  { id: "v-ka", char: "ક", transliteration: "ka", word: "કમળ", meaningEn: "Lotus", emoji: "🪷", color: "#EC4899" },
  { id: "v-kha", char: "ખ", transliteration: "kha", word: "ખટારો", meaningEn: "Truck", emoji: "🚚", color: "#F97316" },
  { id: "v-ga", char: "ગ", transliteration: "ga", word: "ગણપતિ", meaningEn: "Ganesha", emoji: "🐘", color: "#F59E0B" },
  { id: "v-gha", char: "ઘ", transliteration: "gha", word: "ઘર", meaningEn: "House", emoji: "🏠", color: "#10B981" },
  { id: "v-cha", char: "ચ", transliteration: "cha", word: "ચકલી", meaningEn: "Sparrow", emoji: "🐦", color: "#0EA5E9" },
  { id: "v-chha", char: "છ", transliteration: "chha", word: "છત્રી", meaningEn: "Umbrella", emoji: "☂️", color: "#6366F1" },
  { id: "v-ja", char: "જ", transliteration: "ja", word: "જહાજ", meaningEn: "Ship", emoji: "🚢", color: "#3B82F6" },
  { id: "v-jha", char: "ઝ", transliteration: "jha", word: "ઝાડ", meaningEn: "Tree", emoji: "🌳", color: "#059669" },
  { id: "v-ta", char: "ટ", transliteration: "ta", word: "ટામેટું", meaningEn: "Tomato", emoji: "🍅", color: "#EF4444" },
  { id: "v-tha", char: "ઠ", transliteration: "tha", word: "ઠેલો", meaningEn: "Bag", emoji: "🎒", color: "#8B5CF6" },
  { id: "v-da", char: "ડ", transliteration: "da", word: "ડમરું", meaningEn: "Drum", emoji: "🥁", color: "#D97706" },
  { id: "v-dha", char: "ઢ", transliteration: "dha", word: "ઢોલ", meaningEn: "Dhol", emoji: "🪘", color: "#B45309" },
  { id: "v-na1", char: "ણ", transliteration: "na", word: "બાણ", meaningEn: "Arrow", emoji: "🏹", color: "#64748B" },
  { id: "v-t2a", char: "ત", transliteration: "ta", word: "તડબૂચ", meaningEn: "Watermelon", emoji: "🍉", color: "#10B981" },
  { id: "v-th2a", char: "થ", transliteration: "tha", word: "થાળી", meaningEn: "Plate", emoji: "🍽️", color: "#06B6D4" },
  { id: "v-d2a", char: "દ", transliteration: "da", word: "દડો", meaningEn: "Ball", emoji: "⚽", color: "#3B82F6" },
  { id: "v-dh2a", char: "ધ", transliteration: "dha", word: "ધજા", meaningEn: "Flag", emoji: "🚩", color: "#EF4444" },
  { id: "v-na2", char: "ન", transliteration: "na", word: "નળ", meaningEn: "Tap", emoji: "🚰", color: "#0EA5E9" },
  { id: "v-pa", char: "પ", transliteration: "pa", word: "પતંગ", meaningEn: "Kite", emoji: "🪁", color: "#EC4899" },
  { id: "v-pha", char: "ફ", transliteration: "pha", word: "ફળ", meaningEn: "Fruit", emoji: "🍎", color: "#F43F5E" },
  { id: "v-ba", char: "બ", transliteration: "ba", word: "બતક", meaningEn: "Duck", emoji: "🦆", color: "#FBBF24" },
  { id: "v-bha", char: "ભ", transliteration: "bha", word: "ભમરડો", meaningEn: "Spinning Top", emoji: "🌀", color: "#8B5CF6" },
  { id: "v-ma", char: "મ", transliteration: "ma", word: "માછલી", meaningEn: "Fish", emoji: "🐟", color: "#06B6D4" },
  { id: "v-ya", char: "ય", transliteration: "ya", word: "યજ્ઞ", meaningEn: "Sacred Fire", emoji: "🔥", color: "#F97316" },
  { id: "v-ra", char: "ર", transliteration: "ra", word: "રમકડું", meaningEn: "Toy", emoji: "🧸", color: "#F59E0B" },
  { id: "v-la", char: "લ", transliteration: "la", word: "લાડુ", meaningEn: "Laddu", emoji: "🟡", color: "#EAB308" },
  { id: "v-va", char: "વ", transliteration: "va", word: "વાંદરો", meaningEn: "Monkey", emoji: "🐒", color: "#A16207" },
  { id: "v-sha", char: "શ", transliteration: "sha", word: "શંખ", meaningEn: "Conch", emoji: "🐚", color: "#0EA5E9" },
  { id: "v-ssa", char: "ષ", transliteration: "sha", word: "ષટ્કોણ", meaningEn: "Hexagon", emoji: "⬡", color: "#6366F1" },
  { id: "v-sa", char: "સ", transliteration: "sa", word: "સસલું", meaningEn: "Rabbit", emoji: "🐰", color: "#EC4899" },
  { id: "v-ha", char: "હ", transliteration: "ha", word: "હાથી", meaningEn: "Elephant", emoji: "🐘", color: "#64748B" },
  { id: "v-lla", char: "ળ", transliteration: "la", word: "કમળ", meaningEn: "Lotus", emoji: "🌺", color: "#F472B6" },
  { id: "v-ksha", char: "ક્ષ", transliteration: "ksha", word: "ક્ષત્રિય", meaningEn: "Warrior", emoji: "🛡️", color: "#B45309" },
  { id: "v-gna", char: "જ્ઞ", transliteration: "gna", word: "જ્ઞાન", meaningEn: "Knowledge", emoji: "📖", color: "#10B981" },
];

export interface GujaratiNumberItem {
  value: number;
  guDigit: string;
  wordGu: string;
  transliteration: string;
  wordEn: string;
}

export const GUJARATI_NUMBERS_20: GujaratiNumberItem[] = [
  { value: 0, guDigit: "૦", wordGu: "શૂન્ય", transliteration: "shunya", wordEn: "Zero" },
  { value: 1, guDigit: "૧", wordGu: "એક", transliteration: "ek", wordEn: "One" },
  { value: 2, guDigit: "૨", wordGu: "બે", transliteration: "be", wordEn: "Two" },
  { value: 3, guDigit: "૩", wordGu: "ત્રણ", transliteration: "tran", wordEn: "Three" },
  { value: 4, guDigit: "૪", wordGu: "ચાર", transliteration: "chaar", wordEn: "Four" },
  { value: 5, guDigit: "૫", wordGu: "પાંચ", transliteration: "paanch", wordEn: "Five" },
  { value: 6, guDigit: "૬", wordGu: "છ", transliteration: "chha", wordEn: "Six" },
  { value: 7, guDigit: "૭", wordGu: "સાત", transliteration: "saat", wordEn: "Seven" },
  { value: 8, guDigit: "૮", wordGu: "આઠ", transliteration: "aath", wordEn: "Eight" },
  { value: 9, guDigit: "૯", wordGu: "નવ", transliteration: "nav", wordEn: "Nine" },
  { value: 10, guDigit: "૧૦", wordGu: "દસ", transliteration: "das", wordEn: "Ten" },
  { value: 11, guDigit: "૧૧", wordGu: "અગિયાર", transliteration: "agiyar", wordEn: "Eleven" },
  { value: 12, guDigit: "૧૨", wordGu: "બાર", transliteration: "baar", wordEn: "Twelve" },
  { value: 13, guDigit: "૧૩", wordGu: "તેર", transliteration: "ter", wordEn: "Thirteen" },
  { value: 14, guDigit: "૧૪", wordGu: "ચૌદ", transliteration: "chaud", wordEn: "Fourteen" },
  { value: 15, guDigit: "૧૫", wordGu: "પંદર", transliteration: "pandar", wordEn: "Fifteen" },
  { value: 16, guDigit: "૧૬", wordGu: "સોળ", transliteration: "sol", wordEn: "Sixteen" },
  { value: 17, guDigit: "૧૭", wordGu: "સત્તર", transliteration: "sattar", wordEn: "Seventeen" },
  { value: 18, guDigit: "૧૮", wordGu: "અઢાર", transliteration: "adhaar", wordEn: "Eighteen" },
  { value: 19, guDigit: "૧૯", wordGu: "ઓગણીસ", transliteration: "ognis", wordEn: "Nineteen" },
  { value: 20, guDigit: "૨૦", wordGu: "વીસ", transliteration: "vis", wordEn: "Twenty" },
];

export const GUJARATI_VOCAB = [
  { id: "gv-1", gu: "મમ્મી", translit: "Mammi", en: "Mother", emoji: "👩" },
  { id: "gv-2", gu: "પપ્પા", translit: "Pappa", en: "Father", emoji: "👨" },
  { id: "gv-3", gu: "પાણી", translit: "Paani", en: "Water", emoji: "💧" },
  { id: "gv-4", gu: "દૂધ", translit: "Dudh", en: "Milk", emoji: "🥛" },
  { id: "gv-5", gu: "સૂર્ય", translit: "Surya", en: "Sun", emoji: "☀️" },
  { id: "gv-6", gu: "ચંદ્ર", translit: "Chandra", en: "Moon", emoji: "🌙" },
  { id: "gv-7", gu: "તારો", translit: "Taaro", en: "Star", emoji: "⭐" },
  { id: "gv-8", gu: "ફૂલ", translit: "Phool", en: "Flower", emoji: "🌸" },
  { id: "gv-9", gu: "ઘર", translit: "Ghar", en: "Home", emoji: "🏠" },
  { id: "gv-10", gu: "શાળા", translit: "Shaala", en: "School", emoji: "🏫" },
  { id: "gv-11", gu: "પુસ્તક", translit: "Pustak", en: "Book", emoji: "📖" },
  { id: "gv-12", gu: "મિત્ર", translit: "Mitra", en: "Friend", emoji: "🤝" },
];

export const GUJARATI_READING = [
  { id: "gr-1", gu: "આ મારું ઘર છે.", translit: "Aa maaru ghar chhe.", en: "This is my home.", emoji: "🏠" },
  { id: "gr-2", gu: "સૂર્ય પૂર્વમાં ઊગે છે.", translit: "Surya purvamaa uge chhe.", en: "The sun rises in the east.", emoji: "🌅" },
  { id: "gr-3", gu: "મને કેરી બહુ ભાવે છે.", translit: "Mane keri bahu bhaave chhe.", en: "I love mangoes very much.", emoji: "🥭" },
  { id: "gr-4", gu: "મોર આપણું રાષ્ટ્રીય પક્ષી છે.", translit: "Mor aapnu raashtriya pakshi chhe.", en: "The peacock is our national bird.", emoji: "🦚" },
  { id: "gr-5", gu: "આપણે દરરોજ ભણવું જોઈએ.", translit: "Aapne darroj bhanvu joiye.", en: "We should study every day.", emoji: "📚" },
  { id: "gr-6", gu: "ચકલી ચીં ચીં બોલે છે.", translit: "Chakli chi chi bole chhe.", en: "The sparrow chirps chi chi.", emoji: "🐦" },
];
