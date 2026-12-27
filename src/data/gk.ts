import type { BilingualText } from "./types";

export interface GkItem {
  id: string;
  emoji: string;
  en: string;
  gu: string;
  color?: string;
  fact: BilingualText;
}

export interface GkCategory {
  id: string;
  emoji: string;
  title: BilingualText;
  bg: string;
  border: string;
  items: GkItem[];
}

export const GK_CATEGORIES: GkCategory[] = [
  {
    id: "fruits",
    emoji: "🍎",
    title: { en: "Fruits", gu: "ફળો" },
    bg: "#FEF2F2",
    border: "#FCA5A5",
    items: [
      { id: "fr-apple", emoji: "🍎", en: "Apple", gu: "સફરજન", fact: { en: "Apples keep us healthy and strong!", gu: "સફરજન આપણને સ્વસ્થ રાખે છે!" } },
      { id: "fr-mango", emoji: "🥭", en: "Mango", gu: "કેરી", fact: { en: "Mango is the king of fruits!", gu: "કેરી ફળોનો રાજા છે!" } },
      { id: "fr-banana", emoji: "🍌", en: "Banana", gu: "કેળું", fact: { en: "Bananas give quick energy!", gu: "કેળું તરત શક્તિ આપે છે!" } },
      { id: "fr-orange", emoji: "🍊", en: "Orange", gu: "નારંગી", fact: { en: "Oranges are full of Vitamin C.", gu: "નારંગીમાં વિટામિન C ભરપૂર હોય છે." } },
      { id: "fr-grapes", emoji: "🍇", en: "Grapes", gu: "દ્રાક્ષ", fact: { en: "Grapes grow together in bunches.", gu: "દ્રાક્ષ ઝૂમખામાં ઊગે છે." } },
      { id: "fr-watermelon", emoji: "🍉", en: "Watermelon", gu: "તડબૂચ", fact: { en: "Cool and juicy in summer!", gu: "ઉનાળામાં ઠંડું અને રસદાર!" } },
      { id: "fr-strawberry", emoji: "🍓", en: "Strawberry", gu: "સ્ટ્રોબેરી", fact: { en: "Its tiny seeds are on the outside!", gu: "તેના બીજ બહારની બાજુ હોય છે!" } },
      { id: "fr-pineapple", emoji: "🍍", en: "Pineapple", gu: "અનાનસ", fact: { en: "It wears a leafy green crown!", gu: "તેની ઉપર પાંદડાનો મુગટ હોય છે!" } },
    ],
  },
  {
    id: "vegetables",
    emoji: "🥕",
    title: { en: "Vegetables", gu: "શાકભાજી" },
    bg: "#ECFDF5",
    border: "#6EE7B7",
    items: [
      { id: "vg-carrot", emoji: "🥕", en: "Carrot", gu: "ગાજર", fact: { en: "Carrots are great for your eyes!", gu: "ગાજર આંખો માટે ખૂબ સારા છે!" } },
      { id: "vg-potato", emoji: "🥔", en: "Potato", gu: "બટાકું", fact: { en: "Potatoes grow under the ground.", gu: "બટાકા જમીનની નીચે ઊગે છે." } },
      { id: "vg-tomato", emoji: "🍅", en: "Tomato", gu: "ટામેટું", fact: { en: "Red, soft and super tasty!", gu: "લાલ, પોચું અને સ્વાદિષ્ટ!" } },
      { id: "vg-brinjal", emoji: "🍆", en: "Brinjal", gu: "રીંગણ", fact: { en: "Called the king of vegetables!", gu: "શાકભાજીનો રાજા કહેવાય છે!" } },
      { id: "vg-onion", emoji: "🧅", en: "Onion", gu: "ડુંગળી", fact: { en: "Onions have many papery layers.", gu: "ડુંગળીમાં ઘણા પડ હોય છે." } },
      { id: "vg-broccoli", emoji: "🥦", en: "Broccoli", gu: "બ્રોકોલી", fact: { en: "Looks just like a tiny green tree!", gu: "નાનકડા લીલા ઝાડ જેવું દેખાય છે!" } },
      { id: "vg-corn", emoji: "🌽", en: "Corn", gu: "મકાઈ", fact: { en: "Turns into yummy popcorn!", gu: "તેમાંથી પોપકોર્ન બને છે!" } },
      { id: "vg-peas", emoji: "🫛", en: "Peas", gu: "વટાણા", fact: { en: "Green pearls tucked inside a pod.", gu: "શિંગમાં છુપાયેલા લીલા મોતી!" } },
    ],
  },
  {
    id: "animals",
    emoji: "🦁",
    title: { en: "Animals", gu: "પ્રાણીઓ" },
    bg: "#FFFBEB",
    border: "#FCD34D",
    items: [
      { id: "an-lion", emoji: "🦁", en: "Lion", gu: "સિંહ", fact: { en: "Gujarat's Gir Forest is famous for lions!", gu: "ગુજરાતનું ગીર જંગલ સિંહો માટે પ્રખ્યાત છે!" } },
      { id: "an-elephant", emoji: "🐘", en: "Elephant", gu: "હાથી", fact: { en: "The largest land animal on Earth.", gu: "જમીન પરનું સૌથી મોટું પ્રાણી." } },
      { id: "an-cow", emoji: "🐄", en: "Cow", gu: "ગાય", fact: { en: "Gives us healthy milk every day.", gu: "આપણને રોજ તાજું દૂધ આપે છે." } },
      { id: "an-dog", emoji: "🐶", en: "Dog", gu: "કૂતરો", fact: { en: "A loyal and friendly pet.", gu: "વફાદાર અને મિત્રતાભર્યું પાલતુ પ્રાણી." } },
      { id: "an-cat", emoji: "🐱", en: "Cat", gu: "બિલાડી", fact: { en: "Cats love to purr and nap.", gu: "બિલાડીને ઊંઘવું ખૂબ ગમે છે." } },
      { id: "an-rabbit", emoji: "🐰", en: "Rabbit", gu: "સસલું", fact: { en: "Hops fast and loves carrots.", gu: "ઝડપથી કૂદે છે અને ગાજર ભાવે છે." } },
      { id: "an-monkey", emoji: "🐒", en: "Monkey", gu: "વાંદરો", fact: { en: "Loves swinging from tree to tree.", gu: "ઝાડ પર કૂદાકૂદ કરવું ગમે છે." } },
      { id: "an-giraffe", emoji: "🦒", en: "Giraffe", gu: "જિરાફ", fact: { en: "Has the longest neck of all animals!", gu: "સૌથી લાંબી ડોક ધરાવે છે!" } },
    ],
  },
  {
    id: "birds",
    emoji: "🦚",
    title: { en: "Birds", gu: "પક્ષીઓ" },
    bg: "#F0F9FF",
    border: "#7DD3FC",
    items: [
      { id: "bd-peacock", emoji: "🦚", en: "Peacock", gu: "મોર", fact: { en: "National bird of India!", gu: "ભારતનું રાષ્ટ્રીય પક્ષી!" } },
      { id: "bd-parrot", emoji: "🦜", en: "Parrot", gu: "પોપટ", fact: { en: "Can copy human words!", gu: "માણસના અવાજની નકલ કરી શકે છે!" } },
      { id: "bd-sparrow", emoji: "🐦", en: "Sparrow", gu: "ચકલી", fact: { en: "A sweet little singing bird.", gu: "એક મીઠું નાનકડું ગાતું પક્ષી." } },
      { id: "bd-owl", emoji: "🦉", en: "Owl", gu: "ઘુવડ", fact: { en: "Awake at night with big eyes!", gu: "રાત્રે જાગે છે અને મોટી આંખો હોય છે!" } },
      { id: "bd-duck", emoji: "🦆", en: "Duck", gu: "બતક", fact: { en: "Swims happily and says quack!", gu: "પાણીમાં તરે છે અને ક્વેક બોલે છે!" } },
      { id: "bd-swan", emoji: "🦢", en: "Swan", gu: "હંસ", fact: { en: "Graceful white water bird.", gu: "સુંદર સફેદ પાણીનું પક્ષી." } },
    ],
  },
  {
    id: "colours",
    emoji: "🎨",
    title: { en: "Colours", gu: "રંગો" },
    bg: "#FDF2F8",
    border: "#F9A8D4",
    items: [
      { id: "cl-red", emoji: "🔴", en: "Red", gu: "લાલ", color: "#EF4444", fact: { en: "Like apples and roses!", gu: "સફરજન અને ગુલાબ જેવો!" } },
      { id: "cl-blue", emoji: "🔵", en: "Blue", gu: "વાદળી", color: "#3B82F6", fact: { en: "Like the sky and ocean!", gu: "આકાશ અને સમુદ્ર જેવો!" } },
      { id: "cl-yellow", emoji: "🟡", en: "Yellow", gu: "પીળો", color: "#EAB308", fact: { en: "Like the bright sun!", gu: "ચમકતા સૂર્ય જેવો!" } },
      { id: "cl-green", emoji: "🟢", en: "Green", gu: "લીલો", color: "#22C55E", fact: { en: "Like trees and grass!", gu: "ઝાડ અને ઘાસ જેવો!" } },
      { id: "cl-orange", emoji: "🟠", en: "Orange", gu: "કેસરી", color: "#F97316", fact: { en: "Like oranges and marigolds!", gu: "નારંગી અને ગલગોટા જેવો!" } },
      { id: "cl-purple", emoji: "🟣", en: "Purple", gu: "જાંબલી", color: "#A855F7", fact: { en: "Like grapes and brinjals!", gu: "દ્રાક્ષ અને રીંગણ જેવો!" } },
      { id: "cl-pink", emoji: "🩷", en: "Pink", gu: "ગુલાબી", color: "#EC4899", fact: { en: "Like a lotus flower!", gu: "કમળના ફૂલ જેવો!" } },
      { id: "cl-white", emoji: "⚪", en: "White", gu: "સફેદ", color: "#E2E8F0", fact: { en: "Like milk and clouds!", gu: "દૂધ અને વાદળ જેવો!" } },
    ],
  },
  {
    id: "body",
    emoji: "🖐️",
    title: { en: "Body Parts", gu: "શરીરના અંગો" },
    bg: "#FFF7ED",
    border: "#FDBA74",
    items: [
      { id: "bp-eyes", emoji: "👀", en: "Eyes", gu: "આંખો", fact: { en: "Help us see the colourful world!", gu: "રંગબેરંગી દુનિયા જોવામાં મદદ કરે છે!" } },
      { id: "bp-ears", emoji: "👂", en: "Ears", gu: "કાન", fact: { en: "Help us hear music and voices!", gu: "સંગીત અને અવાજ સાંભળવામાં મદદ કરે છે!" } },
      { id: "bp-nose", emoji: "👃", en: "Nose", gu: "નાક", fact: { en: "Helps us smell sweet flowers!", gu: "ફૂલોની સુગંધ લેવામાં મદદ કરે છે!" } },
      { id: "bp-mouth", emoji: "👄", en: "Mouth", gu: "મોં", fact: { en: "Helps us talk, smile, and eat!", gu: "બોલવા, હસવા અને ખાવા માટે!" } },
      { id: "bp-hands", emoji: "🙌", en: "Hands", gu: "હાથ", fact: { en: "Help us clap, write, and hug!", gu: "તાળી પાડવા, લખવા અને રમવા માટે!" } },
      { id: "bp-feet", emoji: "🦶", en: "Feet", gu: "પગ", fact: { en: "Help us walk, run, and jump!", gu: "ચાલવા, દોડવા અને કૂદવા માટે!" } },
    ],
  },
  {
    id: "days",
    emoji: "📅",
    title: { en: "Days of Week", gu: "અઠવાડિયાના વાર" },
    bg: "#F5F3FF",
    border: "#C4B5FD",
    items: [
      { id: "dy-sun", emoji: "☀️", en: "Sunday", gu: "રવિવાર", fact: { en: "Fun family holiday!", gu: "મજાની રજાનો દિવસ!" } },
      { id: "dy-mon", emoji: "1️⃣", en: "Monday", gu: "સોમવાર", fact: { en: "Start of a brand new week.", gu: "નવા અઠવાડિયાની શરૂઆત." } },
      { id: "dy-tue", emoji: "2️⃣", en: "Tuesday", gu: "મંગળવાર", fact: { en: "Second school day of the week.", gu: "અઠવાડિયાનો બીજો દિવસ." } },
      { id: "dy-wed", emoji: "3️⃣", en: "Wednesday", gu: "બુધવાર", fact: { en: "Right in the middle of the week!", gu: "અઠવાડિયાનો વચ્ચેનો દિવસ!" } },
      { id: "dy-thu", emoji: "4️⃣", en: "Thursday", gu: "ગુરુવાર", fact: { en: "Time to learn something new.", gu: "કંઈક નવું શીખવાનો દિવસ." } },
      { id: "dy-fri", emoji: "5️⃣", en: "Friday", gu: "શુક્રવાર", fact: { en: "Almost the weekend!", gu: "રજા નજીક છે!" } },
      { id: "dy-sat", emoji: "🎉", en: "Saturday", gu: "શનિવાર", fact: { en: "Playtime and story time!", gu: "રમવાનો અને વાર્તાનો દિવસ!" } },
    ],
  },
  {
    id: "months",
    emoji: "🗓️",
    title: { en: "Months", gu: "મહિના" },
    bg: "#ECFEFF",
    border: "#67E8F9",
    items: [
      { id: "mo-1", emoji: "🪁", en: "January", gu: "જાન્યુઆરી", fact: { en: "Uttarayan kite festival!", gu: "ઉત્તરાયણનો પતંગ ઉત્સવ!" } },
      { id: "mo-2", emoji: "💐", en: "February", gu: "ફેબ્રુઆરી", fact: { en: "Shortest month of the year.", gu: "વર્ષનો સૌથી ટૂંકો મહિનો." } },
      { id: "mo-3", emoji: "🎨", en: "March", gu: "માર્ચ", fact: { en: "Festival of colours — Holi!", gu: "રંગોનો તહેવાર — હોળી!" } },
      { id: "mo-4", emoji: "🌼", en: "April", gu: "એપ્રિલ", fact: { en: "Warm sunny days begin.", gu: "ગરમીના દિવસો શરૂ થાય છે." } },
      { id: "mo-5", emoji: "🥭", en: "May", gu: "મે", fact: { en: "Summer vacation and mangoes!", gu: "ઉનાળાનું વેકેશન અને કેરી!" } },
      { id: "mo-6", emoji: "🌧️", en: "June", gu: "જૂન", fact: { en: "Raindrops start falling!", gu: "વરસાદનું આગમન!" } },
      { id: "mo-7", emoji: "☂️", en: "July", gu: "જુલાઈ", fact: { en: "Green everywhere in monsoon.", gu: "ચોમાસામાં ચારે બાજુ હરિયાળી." } },
      { id: "mo-8", emoji: "🇮🇳", en: "August", gu: "ઓગસ્ટ", fact: { en: "Independence Day on 15 Aug!", gu: "૧૫ ઓગસ્ટ સ્વાતંત્ર્ય દિન!" } },
      { id: "mo-9", emoji: "🌸", en: "September", gu: "સપ્ટેમ્બર", fact: { en: "Fresh breeze and festivals.", gu: "તાજી હવા અને તહેવારો." } },
      { id: "mo-10", emoji: "💃", en: "October", gu: "ઓક્ટોબર", fact: { en: "Navratri Garba fun!", gu: "નવરાત્રી ગરબાની મજા!" } },
      { id: "mo-11", emoji: "🪔", en: "November", gu: "નવેમ્બર", fact: { en: "Festival of lights — Diwali!", gu: "દીવાનો તહેવાર — દિવાળી!" } },
      { id: "mo-12", emoji: "❄️", en: "December", gu: "ડિસેમ્બર", fact: { en: "Cool winter days & holidays!", gu: "ઠંડી શિયાળાની મજા!" } },
    ],
  },
  {
    id: "seasons",
    emoji: "🌈",
    title: { en: "Seasons", gu: "ઋતુઓ" },
    bg: "#FEFCE8",
    border: "#FDE047",
    items: [
      { id: "se-summer", emoji: "☀️", en: "Summer", gu: "ઉનાળો", fact: { en: "Sunny days, mangoes & ice cream!", gu: "ગરમી, કેરી અને આઈસ્ક્રીમ!" } },
      { id: "se-monsoon", emoji: "🌧️", en: "Monsoon", gu: "ચોમાસું", fact: { en: "Rain, umbrellas & rainbows!", gu: "વરસાદ, છત્રી અને મેઘધનુષ!" } },
      { id: "se-winter", emoji: "🧣", en: "Winter", gu: "શિયાળો", fact: { en: "Cozy sweaters & warm milk!", gu: "સ્વેટર અને ગરમ દૂધ!" } },
      { id: "se-spring", emoji: "🌸", en: "Spring", gu: "વસંત", fact: { en: "Flowers bloom and butterflies dance!", gu: "ફૂલો ખીલે અને પતંગિયા ઉડે!" } },
    ],
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧‍👦",
    title: { en: "Family", gu: "પરિવાર" },
    bg: "#FDF4FF",
    border: "#F0ABFC",
    items: [
      { id: "fm-mom", emoji: "👩", en: "Mother", gu: "માતા / મમ્મી", fact: { en: "Gives warm hugs and love!", gu: "ખૂબ પ્રેમ અને હૂંફ આપે છે!" } },
      { id: "fm-dad", emoji: "👨", en: "Father", gu: "પિતા / પપ્પા", fact: { en: "Always helps and guides us!", gu: "હંમેશા મદદ અને માર્ગદર્શન આપે છે!" } },
      { id: "fm-grandma", emoji: "👵", en: "Grandmother", gu: "દાદી / નાની", fact: { en: "Tells the best bedtime stories!", gu: "સરસ મજાની વાર્તાઓ કહે છે!" } },
      { id: "fm-grandpa", emoji: "👴", en: "Grandfather", gu: "દાદા / નાના", fact: { en: "Shares wisdom and smiles!", gu: "જ્ઞાન અને સ્મિત વહેંચે છે!" } },
      { id: "fm-brother", emoji: "👦", en: "Brother", gu: "ભાઈ", fact: { en: "Fun buddy to play with!", gu: "રમવા માટે મજેદાર મિત્ર!" } },
      { id: "fm-sister", emoji: "👧", en: "Sister", gu: "બહેન", fact: { en: "Caring friend forever!", gu: "હંમેશા સાથ આપતી મિત્ર!" } },
    ],
  },
  {
    id: "transport",
    emoji: "🚌",
    title: { en: "Transport", gu: "વાહનો" },
    bg: "#EFF6FF",
    border: "#93C5FD",
    items: [
      { id: "tr-car", emoji: "🚗", en: "Car", gu: "કાર", fact: { en: "Runs on roads with 4 wheels.", gu: "૪ પૈડાં સાથે રસ્તા પર ચાલે છે." } },
      { id: "tr-bus", emoji: "🚌", en: "Bus", gu: "બસ", fact: { en: "Takes many kids to school!", gu: "ઘણા બાળકોને શાળાએ લઈ જાય છે!" } },
      { id: "tr-train", emoji: "🚂", en: "Train", gu: "રેલગાડી", fact: { en: "Goes chook-chook on tracks!", gu: "પાટા પર છુક-છુક ચાલે છે!" } },
      { id: "tr-plane", emoji: "✈️", en: "Aeroplane", gu: "વિમાન", fact: { en: "Flies high above the clouds!", gu: "વાદળોની ઉપર ઊંચું ઊડે છે!" } },
      { id: "tr-ship", emoji: "🚢", en: "Ship", gu: "વહાણ / જહાજ", fact: { en: "Sails across the big blue sea!", gu: "મોટા સમુદ્રમાં તરે છે!" } },
      { id: "tr-cycle", emoji: "🚲", en: "Bicycle", gu: "સાયકલ", fact: { en: "Healthy and fun to pedal!", gu: "તંદુરસ્તી માટે ઉત્તમ અને મજેદાર!" } },
    ],
  },
  {
    id: "nature",
    emoji: "🌳",
    title: { en: "Nature", gu: "પ્રકૃતિ" },
    bg: "#F0FDF4",
    border: "#86EFAC",
    items: [
      { id: "nt-sun", emoji: "☀️", en: "Sun", gu: "સૂર્ય", fact: { en: "Gives us light and warmth!", gu: "આપણને પ્રકાશ અને ગરમી આપે છે!" } },
      { id: "nt-moon", emoji: "🌙", en: "Moon", gu: "ચંદ્ર", fact: { en: "Shines gently in the night sky.", gu: "રાત્રે આકાશમાં શાંતિથી ચમકે છે." } },
      { id: "nt-star", emoji: "⭐", en: "Stars", gu: "તારા", fact: { en: "Twinkle like tiny diamonds!", gu: "નાના હીરાની જેમ ટમટમે છે!" } },
      { id: "nt-tree", emoji: "🌳", en: "Tree", gu: "ઝાડ", fact: { en: "Gives us shade, fruit & clean air!", gu: "આપણને છાંયો, ફળ અને શુદ્ધ હવા આપે છે!" } },
      { id: "nt-mountain", emoji: "⛰️", en: "Mountain", gu: "પર્વત", fact: { en: "Tall rocks reaching up to the clouds!", gu: "વાદળોને અડતા ઊંચા પર્વતો!" } },
      { id: "nt-rainbow", emoji: "🌈", en: "Rainbow", gu: "મેઘધનુષ", fact: { en: "Has 7 magical colours!", gu: "તેમાં ૭ જાદુઈ રંગો હોય છે!" } },
    ],
  },
];
