# Kids Learning World 🌟

A playful, offline-first, bilingual (**English & Gujarati**) educational Progressive Web App for children aged **4–8** (Nursery, Junior KG, Senior KG — ready to expand to Standard 1–3+).

Zero ads. Zero external links inside children's learning areas. Works completely offline after first load.

## Features

- **Multiple Child Profiles** — Individual name, avatar, theme color, grade, preferred learning medium (English / Gujarati), stars, streaks, and achievements stored locally in IndexedDB (Dexie.js).
- **English World** — Capital & small A–Z, phonics & pronunciation, cursive A–Z tracing, vowels & consonants, CVC words, vocabulary, and simple sentences.
- **Gujarati World** — ગુજરાતી સ્વર (vowels), વ્યંજન (consonants), અંક (numbers 0–100), vocabulary, reading basics, and tracing practice.
- **Mathematics World** — Numbers 1–100, bilingual number names, interactive counting, before/after/between, visual addition & subtraction, shapes & patterns.
- **General Knowledge World** — 12 illustrated categories: Fruits, Vegetables, Animals, Birds, Colours, Body Parts, Days, Months, Seasons, Family, Transport, and Nature.
- **Games & Activities** — Memory Match, Drag & Drop / Tap-to-Sort, Picture Identification, Bilingual Quiz, Word Builder Puzzle, and Handwriting Studio.
- **Handwriting & Tracing Studio** — Smooth touch/mouse/stylus HTML5 Canvas with ghost letter/digit/Gujarati/cursive guides, colors, brush sizes, undo, clear, and star rewards.
- **Audio & Sound Effects** — Offline Web Speech API pronunciation (`en-IN`/`en-US` and `gu-IN` with smart fallback) plus Web Audio synthesized chimes and fanfare.
- **Rewards & Badges** — Stars, daily streak tracker, collectible badges, and confetti celebrations.
- **Parent Dashboard** — Protected by a kid-proof math gate; view each child's progress across modules, activity log, manage profiles, adjust audio settings, and export/import JSON backups.
- **Installable Offline PWA** — Custom Service Worker, offline fallback page, bundled `@fontsource` fonts, and generated app icons.

## Getting Started

```bash
npm install
npm run generate-icons
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build locally |
| `npm run typecheck` | Run strict TypeScript check |
| `npm run lint` | Run ESLint checks |
| `npm run generate-icons` | Regenerate PWA PNG icons |

## Documentation

- [Architecture & Requirements Analysis](./docs/architecture.md)
- [Future MongoDB Atlas Cloud Sync Roadmap](./docs/cloud-sync-roadmap.md)

## Tech Stack

- Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- Dexie.js (IndexedDB) · Zod · Framer Motion · Lucide React · Canvas Confetti
- Local bundled fonts via `@fontsource` (`Fredoka`, `Nunito`, `Noto Sans Gujarati`, `Dancing Script`)
- Ready for Vercel free-tier deployment
