import type { BilingualText, GradeId } from "./types";

export interface EnglishLetter {
  id: string;
  upper: string;
  lower: string;
  phonics: string;
  soundCue: string;
  word: string;
  wordGu: string;
  emoji: string;
  isVowel: boolean;
  sentence: string;
  color: string;
  grades: GradeId[];
}

export const ENGLISH_ALPHABET: EnglishLetter[] = [
  { id: "a", upper: "A", lower: "a", phonics: "/æ/ as in ah", soundCue: "A says ah, Apple!", word: "Apple", wordGu: "સફરજન", emoji: "🍎", isVowel: true, sentence: "A is for red Apple.", color: "#EF4444", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "b", upper: "B", lower: "b", phonics: "/b/ as in buh", soundCue: "B says buh, Ball!", word: "Ball", wordGu: "દડો", emoji: "⚽", isVowel: false, sentence: "B is for bouncy Ball.", color: "#3B82F6", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "c", upper: "C", lower: "c", phonics: "/k/ as in kuh", soundCue: "C says kuh, Cat!", word: "Cat", wordGu: "બિલાડી", emoji: "🐱", isVowel: false, sentence: "C is for cute Cat.", color: "#F59E0B", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "d", upper: "D", lower: "d", phonics: "/d/ as in duh", soundCue: "D says duh, Dog!", word: "Dog", wordGu: "કૂતરો", emoji: "🐶", isVowel: false, sentence: "D is for happy Dog.", color: "#D97706", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "e", upper: "E", lower: "e", phonics: "/ɛ/ as in eh", soundCue: "E says eh, Elephant!", word: "Elephant", wordGu: "હાથી", emoji: "🐘", isVowel: true, sentence: "E is for big Elephant.", color: "#8B5CF6", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "f", upper: "F", lower: "f", phonics: "/f/ as in fuh", soundCue: "F says fuh, Fish!", word: "Fish", wordGu: "માછલી", emoji: "🐟", isVowel: false, sentence: "F is for swimming Fish.", color: "#06B6D4", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "g", upper: "G", lower: "g", phonics: "/g/ as in guh", soundCue: "G says guh, Grapes!", word: "Grapes", wordGu: "દ્રાક્ષ", emoji: "🍇", isVowel: false, sentence: "G is for sweet Grapes.", color: "#7C3AED", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "h", upper: "H", lower: "h", phonics: "/h/ as in huh", soundCue: "H says huh, Hat!", word: "Hat", wordGu: "ટોપી", emoji: "🎩", isVowel: false, sentence: "H is for cool Hat.", color: "#64748B", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "i", upper: "I", lower: "i", phonics: "/ɪ/ as in ih", soundCue: "I says ih, Ice cream!", word: "Ice Cream", wordGu: "આઈસ્ક્રીમ", emoji: "🍦", isVowel: true, sentence: "I is for yummy Ice Cream.", color: "#EC4899", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "j", upper: "J", lower: "j", phonics: "/dʒ/ as in juh", soundCue: "J says juh, Juice!", word: "Juice", wordGu: "રસ", emoji: "🧃", isVowel: false, sentence: "J is for fresh Juice.", color: "#F97316", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "k", upper: "K", lower: "k", phonics: "/k/ as in kuh", soundCue: "K says kuh, Kite!", word: "Kite", wordGu: "પતંગ", emoji: "🪁", isVowel: false, sentence: "K is for flying Kite.", color: "#0EA5E9", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "l", upper: "L", lower: "l", phonics: "/l/ as in luh", soundCue: "L says luh, Lion!", word: "Lion", wordGu: "સિંહ", emoji: "🦁", isVowel: false, sentence: "L is for brave Lion.", color: "#EAB308", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "m", upper: "M", lower: "m", phonics: "/m/ as in mmm", soundCue: "M says mmm, Mango!", word: "Mango", wordGu: "કેરી", emoji: "🥭", isVowel: false, sentence: "M is for juicy Mango.", color: "#F59E0B", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "n", upper: "N", lower: "n", phonics: "/n/ as in nnn", soundCue: "N says nnn, Nest!", word: "Nest", wordGu: "માળો", emoji: "🪹", isVowel: false, sentence: "N is for cozy Nest.", color: "#A16207", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "o", upper: "O", lower: "o", phonics: "/ɒ/ as in ah", soundCue: "O says oh, Orange!", word: "Orange", wordGu: "નારંગી", emoji: "🍊", isVowel: true, sentence: "O is for round Orange.", color: "#F97316", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "p", upper: "P", lower: "p", phonics: "/p/ as in puh", soundCue: "P says puh, Peacock!", word: "Peacock", wordGu: "મોર", emoji: "🦚", isVowel: false, sentence: "P is for pretty Peacock.", color: "#0D9488", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "q", upper: "Q", lower: "q", phonics: "/kw/ as in kwuh", soundCue: "Q says kwuh, Queen!", word: "Queen", wordGu: "રાણી", emoji: "👑", isVowel: false, sentence: "Q is for kind Queen.", color: "#EAB308", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "r", upper: "R", lower: "r", phonics: "/r/ as in ruh", soundCue: "R says ruh, Rainbow!", word: "Rainbow", wordGu: "મેઘધનુષ", emoji: "🌈", isVowel: false, sentence: "R is for bright Rainbow.", color: "#EC4899", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "s", upper: "S", lower: "s", phonics: "/s/ as in sss", soundCue: "S says sss, Sun!", word: "Sun", wordGu: "સૂર્ય", emoji: "☀️", isVowel: false, sentence: "S is for shining Sun.", color: "#F59E0B", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "t", upper: "T", lower: "t", phonics: "/t/ as in tuh", soundCue: "T says tuh, Tree!", word: "Tree", wordGu: "ઝાડ", emoji: "🌳", isVowel: false, sentence: "T is for green Tree.", color: "#10B981", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "u", upper: "U", lower: "u", phonics: "/ʌ/ as in uh", soundCue: "U says uh, Umbrella!", word: "Umbrella", wordGu: "છત્રી", emoji: "☂️", isVowel: true, sentence: "U is for rain Umbrella.", color: "#6366F1", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "v", upper: "V", lower: "v", phonics: "/v/ as in vuh", soundCue: "V says vuh, Van!", word: "Van", wordGu: "વાન", emoji: "🚐", isVowel: false, sentence: "V is for yellow Van.", color: "#3B82F6", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "w", upper: "W", lower: "w", phonics: "/w/ as in wuh", soundCue: "W says wuh, Whale!", word: "Whale", wordGu: "વ્હેલ", emoji: "🐳", isVowel: false, sentence: "W is for splashy Whale.", color: "#0EA5E9", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "x", upper: "X", lower: "x", phonics: "/ks/ as in ks", soundCue: "X is for Xylophone!", word: "Xylophone", wordGu: "ઝાયલોફોન", emoji: "🎵", isVowel: false, sentence: "X is for musical Xylophone.", color: "#A855F7", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "y", upper: "Y", lower: "y", phonics: "/j/ as in yuh", soundCue: "Y says yuh, Yo-Yo!", word: "Yo-Yo", wordGu: "યો-યો", emoji: "🪀", isVowel: false, sentence: "Y is for spinning Yo-Yo.", color: "#EF4444", grades: ["nursery", "jr-kg", "sr-kg"] },
  { id: "z", upper: "Z", lower: "z", phonics: "/z/ as in zzz", soundCue: "Z says zzz, Zebra!", word: "Zebra", wordGu: "ઝીબ્રા", emoji: "🦓", isVowel: false, sentence: "Z is for striped Zebra.", color: "#334155", grades: ["nursery", "jr-kg", "sr-kg"] },
];

export interface CvcWord {
  id: string;
  word: string;
  family: string;
  emoji: string;
  gu: string;
  sound: string;
}

export const CVC_WORDS: CvcWord[] = [
  { id: "cat", word: "CAT", family: "-at", emoji: "🐱", gu: "બિલાડી", sound: "c - a - t, cat!" },
  { id: "bat", word: "BAT", family: "-at", emoji: "🦇", gu: "ચામાચીડિયું", sound: "b - a - t, bat!" },
  { id: "hat", word: "HAT", family: "-at", emoji: "🎩", gu: "ટોપી", sound: "h - a - t, hat!" },
  { id: "mat", word: "MAT", family: "-at", emoji: "🧶", gu: "સાદડી", sound: "m - a - t, mat!" },
  { id: "dog", word: "DOG", family: "-og", emoji: "🐶", gu: "કૂતરો", sound: "d - o - g, dog!" },
  { id: "log", word: "LOG", family: "-og", emoji: "🪵", gu: "લાકડું", sound: "l - o - g, log!" },
  { id: "pig", word: "PIG", family: "-ig", emoji: "🐷", gu: "ભૂંડ", sound: "p - i - g, pig!" },
  { id: "hen", word: "HEN", family: "-en", emoji: "🐔", gu: "મરઘી", sound: "h - e - n, hen!" },
  { id: "pen", word: "PEN", family: "-en", emoji: "🖊️", gu: "પેન", sound: "p - e - n, pen!" },
  { id: "ten", word: "TEN", family: "-en", emoji: "🔟", gu: "દસ", sound: "t - e - n, ten!" },
  { id: "sun", word: "SUN", family: "-un", emoji: "☀️", gu: "સૂર્ય", sound: "s - u - n, sun!" },
  { id: "run", word: "RUN", family: "-un", emoji: "🏃", gu: "દોડવું", sound: "r - u - n, run!" },
  { id: "cup", word: "CUP", family: "-up", emoji: "☕", gu: "કપ", sound: "c - u - p, cup!" },
  { id: "bus", word: "BUS", family: "-us", emoji: "🚌", gu: "બસ", sound: "b - u - s, bus!" },
  { id: "bed", word: "BED", family: "-ed", emoji: "🛏️", gu: "પલંગ", sound: "b - e - d, bed!" },
  { id: "bug", word: "BUG", family: "-ug", emoji: "🐞", gu: "કીડો", sound: "b - u - g, bug!" },
];

export interface VocabItem {
  id: string;
  word: string;
  gu: string;
  emoji: string;
  category: string;
}

export const ENGLISH_VOCAB: VocabItem[] = [
  { id: "v-happy", word: "Happy", gu: "ખુશ", emoji: "😊", category: "Feelings" },
  { id: "v-book", word: "Book", gu: "પુસ્તક", emoji: "📖", category: "School" },
  { id: "v-star", word: "Star", gu: "તારો", emoji: "⭐", category: "Sky" },
  { id: "v-cloud", word: "Cloud", gu: "વાદળ", emoji: "☁️", category: "Sky" },
  { id: "v-flower", word: "Flower", gu: "ફૂલ", emoji: "🌸", category: "Nature" },
  { id: "v-smile", word: "Smile", gu: "સ્મિત", emoji: "😁", category: "Feelings" },
  { id: "v-house", word: "House", gu: "ઘર", emoji: "🏠", category: "Home" },
  { id: "v-water", word: "Water", gu: "પાણી", emoji: "💧", category: "Nature" },
  { id: "v-friend", word: "Friend", gu: "મિત્ર", emoji: "🤝", category: "People" },
  { id: "v-music", word: "Music", gu: "સંગીત", emoji: "🎶", category: "Fun" },
  { id: "v-balloon", word: "Balloon", gu: "ફુગ્ગો", emoji: "🎈", category: "Fun" },
  { id: "v-moon", word: "Moon", gu: "ચંદ્ર", emoji: "🌙", category: "Sky" },
];

export interface SimpleSentence {
  id: string;
  emoji: string;
  text: BilingualText;
  highlight: string;
}

export const SIMPLE_SENTENCES: SimpleSentence[] = [
  { id: "s1", emoji: "🐱", text: { en: "The cat is on the mat.", gu: "બિલાડી સાદડી પર છે." }, highlight: "cat" },
  { id: "s2", emoji: "☀️", text: { en: "The sun is very bright.", gu: "સૂર્ય ખૂબ તેજસ્વી છે." }, highlight: "sun" },
  { id: "s3", emoji: "🍎", text: { en: "I like to eat red apples.", gu: "મને લાલ સફરજન ખાવું ગમે છે." }, highlight: "apples" },
  { id: "s4", emoji: "🐶", text: { en: "My dog loves to play.", gu: "મારા કૂતરાને રમવું ગમે છે." }, highlight: "dog" },
  { id: "s5", emoji: "🌸", text: { en: "This is a pretty flower.", gu: "આ એક સુંદર ફૂલ છે." }, highlight: "flower" },
  { id: "s6", emoji: "📚", text: { en: "I read a book every day.", gu: "હું દરરોજ પુસ્તક વાંચું છું." }, highlight: "book" },
  { id: "s7", emoji: "🐦", text: { en: "The bird can fly high.", gu: "પક્ષી ઊંચું ઊડી શકે છે." }, highlight: "bird" },
  { id: "s8", emoji: "💧", text: { en: "Please drink clean water.", gu: "કૃપા કરીને સ્વચ્છ પાણી પીઓ." }, highlight: "water" },
];
