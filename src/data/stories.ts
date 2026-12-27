import type { BilingualText } from "./types";

export interface StoryItem {
  id: string;
  kind: "rhyme" | "story";
  emoji: string;
  bg: string;
  border: string;
  title: BilingualText;
  lines: { en: string; gu: string }[];
  moral?: BilingualText;
}

export const STORIES_AND_RHYMES: StoryItem[] = [
  {
    id: "twinkle-star",
    kind: "rhyme",
    emoji: "⭐",
    bg: "#FEFCE8",
    border: "#FDE047",
    title: { en: "Twinkle, Twinkle Little Star", gu: "ટમટમતા નાના તારા" },
    lines: [
      { en: "Twinkle, twinkle, little star,", gu: "ટમટમ ટમટમ નાના તારા," },
      { en: "How I wonder what you are!", gu: "કેવા સુંદર લાગે પ્યારા!" },
      { en: "Up above the world so high,", gu: "આકાશમાં ઊંચે ચમકો છો," },
      { en: "Like a diamond in the sky.", gu: "હીરા જેવા ઝગમગો છો." },
    ],
  },
  {
    id: "chanda-mama",
    kind: "rhyme",
    emoji: "🌙",
    bg: "#F5F3FF",
    border: "#C4B5FD",
    title: { en: "Chanda Mama (Moon Uncle)", gu: "ચાંદા મામા" },
    lines: [
      { en: "Moon Uncle lives far away,", gu: "ચાંદા મામા દૂરના," },
      { en: "Shining softly where we play.", gu: "પુઆ પકાવે પૂરના." },
      { en: "Bring us stories warm and bright,", gu: "આપને આપે થાળીમાં," },
      { en: "Watch us sleep safe through the night.", gu: "મુન્નાને આપે પ્યાલીમાં." },
    ],
  },
  {
    id: "rain-rain",
    kind: "rhyme",
    emoji: "🌧️",
    bg: "#F0F9FF",
    border: "#7DD3FC",
    title: { en: "Rain, Rain, Go Away", gu: "આવ રે વરસાદ" },
    lines: [
      { en: "Rain, rain, go away,", gu: "આવ રે વરસાદ, ઘેબરિયો પરસાદ," },
      { en: "Come again another day.", gu: "ઊની ઊની રોટલી ને કારેલાનું શાક!" },
      { en: "Little children want to play,", gu: "વરસાદમાં નાચે મોર અને ચકલી," },
      { en: "Come again another day!", gu: "બાળકો રમે આનંદથી!" },
    ],
  },
  {
    id: "thirsty-crow",
    kind: "story",
    emoji: "🐦",
    bg: "#ECFDF5",
    border: "#6EE7B7",
    title: { en: "The Thirsty Crow", gu: "તરસ્યો કાગડો" },
    lines: [
      {
        en: "One hot sunny day, a thirsty crow flew everywhere looking for water.",
        gu: "એક ગરમ દિવસે, એક તરસ્યો કાગડો પાણી શોધતો આમતેમ ઊડ્યો.",
      },
      {
        en: "He found a pot with a little water right at the bottom.",
        gu: "તેને એક માટલું મળ્યું, જેમાં પાણી ખૂબ નીચે હતું.",
      },
      {
        en: "The clever crow dropped tiny pebbles into the pot, one by one.",
        gu: "હોશિયાર કાગડાએ એક-એક કરીને નાના કાંકરા માટલામાં નાખ્યા.",
      },
      {
        en: "The water rose to the top! He drank happily and flew away.",
        gu: "પાણી ઉપર આવી ગયું! કાગડાએ ખુશ થઈ પાણી પીધું અને ઊડી ગયો.",
      },
    ],
    moral: {
      en: "Moral: Where there is a will, there is a way!",
      gu: "બોધ: પ્રયત્ન અને બુદ્ધિથી દરેક કામ શક્ય છે!",
    },
  },
  {
    id: "kind-lion",
    kind: "story",
    emoji: "🦁",
    bg: "#FFFBEB",
    border: "#FCD34D",
    title: { en: "The Lion & The Little Mouse", gu: "સિંહ અને ઉંદર" },
    lines: [
      {
        en: "A tiny mouse woke up a sleepy lion. The kind lion let him go.",
        gu: "એક નાના ઉંદરે સૂતેલા સિંહને જગાડ્યો. દયાળુ સિંહે તેને છોડી દીધો.",
      },
      {
        en: "Later, the lion got stuck in a hunter's rope net.",
        gu: "પછી એક દિવસ સિંહ શિકારીની જાળમાં ફસાઈ ગયો.",
      },
      {
        en: "The little mouse chewed the ropes and set the big lion free!",
        gu: "નાના ઉંદરે જાળ કાપીને મોટા સિંહને આઝાદ કરી દીધો!",
      },
      {
        en: "They became best friends forever in the sunny jungle.",
        gu: "બંને જંગલમાં હંમેશા માટે સારા મિત્રો બની ગયા.",
      },
    ],
    moral: {
      en: "Moral: Even a small friend can be a big help!",
      gu: "બોધ: નાનો મિત્ર પણ મોટી મદદ કરી શકે છે!",
    },
  },
  {
    id: "sharing-is-caring",
    kind: "story",
    emoji: "🍎",
    bg: "#FDF2F8",
    border: "#F9A8D4",
    title: { en: "Sharing Brings Smiles", gu: "વહેંચવાથી ખુશી વધે" },
    lines: [
      {
        en: "Maya brought two shiny red apples to school.",
        gu: "માયા શાળાએ બે ચમકતા લાલ સફરજન લાવી હતી.",
      },
      {
        en: "Her friend Kabir forgot his lunch box at home.",
        gu: "તેનો મિત્ર કબીર ઘરે પોતાનો નાસ્તાનો ડબ્બો ભૂલી ગયો હતો.",
      },
      {
        en: "Maya smiled and shared one sweet apple with him.",
        gu: "માયાએ સ્મિત સાથે એક મીઠું સફરજન તેને આપ્યું.",
      },
      {
        en: "Both friends laughed and enjoyed their snack together!",
        gu: "બંને મિત્રોએ સાથે હસીને નાસ્તાની મજા માણી!",
      },
    ],
    moral: {
      en: "Moral: Sharing makes friendship stronger and happier!",
      gu: "બોધ: વહેંચીને ખાવાથી મિત્રતા અને આનંદ બમણો થાય છે!",
    },
  },
];
