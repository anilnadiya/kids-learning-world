# Kids Learning World — Architecture & Requirements Analysis

## 1. Business Requirements Summary

**Kids Learning World** is an offline-first, bilingual (English & Gujarati) educational Progressive Web App (PWA) crafted for children aged **4–8** across:
- **Nursery** (ages 3–4)
- **Junior KG** (ages 4–5)
- **Senior KG** (ages 5–6)
- **Future expansion:** Standard 1, 2, 3+ via grade-tagged curriculum data

### Core Goals
- **Child-first UX:** Large tap targets (≥ 48px), playful cartoon illustrations, gentle animations, instant voice feedback, zero ads, and zero distracting external links.
- **Multi-child households & classrooms:** Unlimited local profiles, each storing name, avatar, theme color, preferred learning medium (`en` / `gu`), grade/class, individual progress, stars, daily streaks, and unlocked badges.
- **True offline-first:** Works reliably with zero internet connection on phones, tablets, and desktops once loaded, and installs to the home screen as a standalone PWA.
- **Free-tier friendly:** Built for Vercel Hobby hosting, local-first IndexedDB (Dexie.js), bundled `@fontsource` web fonts, Web Speech API pronunciation, and synthesized Web Audio SFX (no paid media/API dependencies).
- **Cloud-ready:** Clean repository boundary and sync queue so MongoDB Atlas can be added later without refactoring UI components.

---

## 2. Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Modern React architecture, static prerendering for speed on Vercel free tier, clean route-level code splitting. |
| Styling | **Tailwind CSS v4 + `@fontsource` local fonts** | Zero external font fetches at build or runtime (guaranteed offline PWA support). Uses *Fredoka* (playful display), *Nunito* (readable body), *Noto Sans Gujarati* (crisp Gujarati script), and *Dancing Script* (cursive writing guide). |
| Local Persistence | **IndexedDB via Dexie.js + `dexie-react-hooks`** | Structured, indexed, reactive local database supporting large progress histories, multi-child isolation, and future sync queues — far superior to `localStorage`. |
| Audio & SFX | **Web Speech API + Web Audio API synthesizer** | Zero external MP3 hosting, works offline, speaks English (`en-IN` / `en-US`) and Gujarati (`gu-IN` with graceful fallback notice if the device OS lacks a Gujarati voice pack). Synthesizes cheerful chimes, pops, and fanfare with zero asset weight. |
| Handwriting | **HTML5 Canvas with Pointer Events** | Smooth Bezier strokes across mouse, touch, and stylus. Supports print A–Z, cursive A–Z, numbers 1–100, and Gujarati letters with dashed guide overlays, colors, brush sizes, undo, clear, and completion star rewards. |
| PWA / Offline | **App Manifest (`src/app/manifest.ts`) + Custom Service Worker (`public/sw.js`)** | Lightweight, transparent, works with both Next.js Turbopack and Webpack builds without fragile legacy `next-pwa` plugins. |
| Illustrations | **Inline SVG Mascot ("Kido") + Styled Cartoon Vector/Emoji Cards** | Retina-sharp at every size, 0 KB network cost, completely offline, ad-free, consistent pastel cartoon aesthetic. |
| Validation | **Zod** | Validates profile forms, JSON backup import/export files, and future cloud API payloads. |
| Parent Safety | **Kid-proof Arithmetic Gate** | Simple math challenge guards the Parent Dashboard (profile deletion, data reset, backup export/import, audio settings). |

---

## 3. Folder Structure

```text
kids-learning/
├── docs/
│   ├── architecture.md          # Requirements, architecture, and design decisions
│   └── cloud-sync-roadmap.md    # MongoDB Atlas sync & Standard 1–3 scaling plan
├── public/
│   ├── icons/                   # Installable PWA icons (192, 512, maskable)
│   ├── sw.js                    # Offline-first Service Worker
│   └── offline.html             # Friendly offline fallback page
├── scripts/
│   └── generate-icons.mjs       # Generates crisp PNG icons from SVG templates
└── src/
    ├── app/                     # Next.js App Router pages (one world per route)
    │   ├── layout.tsx           # Root shell, bundled fonts, providers, metadata
    │   ├── globals.css          # Theme tokens, cartoon shadows, animations
    │   ├── manifest.ts          # Dynamic web app manifest
    │   ├── page.tsx             # Home Learning Hub (auto-routes to onboarding if no profiles)
    │   ├── profiles/page.tsx    # Child profile picker & manager
    │   ├── english/page.tsx     # English World (7 interactive sub-modules)
    │   ├── gujarati/page.tsx    # Gujarati World (5 interactive sub-modules)
    │   ├── math/page.tsx        # Math World (6 interactive sub-modules)
    │   ├── gk/page.tsx          # General Knowledge World (12 categories)
    │   ├── games/page.tsx       # Games Arcade (6 playable games & activities)
    │   ├── tracing/page.tsx     # Dedicated Handwriting & Tracing Studio
    │   ├── rewards/page.tsx     # Stars, badges & achievements chest
    │   └── parent/page.tsx      # Parent Dashboard (behind math gate)
    ├── components/
    │   ├── layout/              # AppShell, TopBar, MobileBottomNav, PwaRegistrar
    │   ├── ui/                  # ToyButton, BubbleCard, AudioButton, ProgressBar, Tabs, Modal
    │   ├── mascot/              # KidoMascot (SVG buddy with expressions)
    │   ├── profile/             # AvatarBadge, ProfileFormModal, ProfileCard
    │   ├── tracing/             # TracingCanvas (smooth handwriting & tracing engine)
    │   ├── games/               # MemoryMatch, DragDropSort, PictureId, Quiz, WordPuzzle
    │   └── modules/             # Reusable subject explorers & interactive quizzes
    ├── data/
    │   ├── types.ts             # Shared bilingual & grade-tagged curriculum interfaces
    │   ├── i18n.ts              # Complete English & Gujarati UI dictionaries
    │   ├── avatars.ts           # Child avatars & theme palettes
    │   ├── achievements.ts      # Badge rules & reward definitions
    │   ├── english.ts           # A–Z, phonics, cursive, vowels, CVC, vocab, sentences
    │   ├── gujarati.ts          # Swars, vyanjans, numbers, vocab, reading basics
    │   ├── math.ts              # Number names (EN/GU), counting, shapes, patterns
    │   └── gk.ts                # 12 GK categories (EN + GU + pronunciation + fun facts)
    ├── hooks/
    │   ├── useApp.tsx           # Active profile context, settings, live Dexie sync
    │   └── useSpeech.ts         # Pronunciation + sound effect controller
    └── lib/
        ├── db/
        │   ├── schema.ts        # Dexie schema & typed table definitions
        │   └── repository.ts    # All DB read/write/analytics/backup/sync-queue methods
        ├── audio.ts             # Web Audio API playful sound effects
        ├── confetti.ts          # Celebration bursts honoring prefers-reduced-motion
        └── utils.ts             # Helpers (Gujarati digits, streak calc, classnames)
```

---

## 4. Data Model (IndexedDB / Dexie.js)

Every record uses a client-generated UUID and ISO `updatedAt` timestamp to keep future cloud synchronization seamless:

- **`profiles`** — `id`, `name`, `avatarId`, `themeColor`, `medium` (`'en' | 'gu'`), `grade` (`'nursery' | 'jr-kg' | 'sr-kg' | 'std-1' | 'std-2' | 'std-3'`), `stars`, `streakDays`, `lastActiveDate`, `createdAt`, `updatedAt`
- **`progress`** — `id` (`${profileId}:${module}:${itemId}`), `profileId`, `module`, `category`, `itemId`, `completed`, `score`, `starsEarned`, `attempts`, `bestScore`, `updatedAt`
- **`activities`** — `id`, `profileId`, `module`, `category`, `title`, `starsEarned`, `durationSeconds`, `timestamp`
- **`achievements`** — `id` (`${profileId}:${badgeId}`), `profileId`, `badgeId`, `unlockedAt`
- **`settings`** — `key` (`'app'`), `activeProfileId`, `soundEnabled`, `speechEnabled`, `speechRate`, `reducedMotion`, `updatedAt`
- **`syncQueue`** — `id`, `entityType`, `entityId`, `operation` (`'upsert' | 'delete'`), `payload`, `createdAt`, `synced`

---

## 5. Curriculum Phasing & Scalability

All curriculum items implement `CurriculumItem` with:
- `id`: stable semantic key (e.g., `en-alpha-a`, `gu-swar-a`, `gk-fruit-mango`)
- `grades`: array of grades (`['nursery', 'jr-kg', 'sr-kg']`)
- `en` / `gu`: bilingual labels, descriptions, and phonetics

To add **Standard 1, 2, 3** later:
1. Add curriculum files tagged with `'std-1'`, `'std-2'`, `'std-3'`.
2. Enable those grades in the grade selector (`GRADES` array in `src/data/types.ts`).
3. No database migration or UI rewrite is required.

---

## 6. Phased Implementation Plan

1. **Foundation:** Project config, docs, local fonts, Dexie schema & repository, i18n dictionary.
2. **Design System:** Playful cartoon theme tokens, `KidoMascot`, `ToyButton`, `BubbleCard`, audio/SFX hooks, responsive shell.
3. **Profiles & Hub:** Onboarding/profile switcher, multi-child creation/editing, Home World Hub with live stars & streak.
4. **Learning Worlds:** English (7 sub-tabs), Gujarati (5 sub-tabs), Mathematics (6 sub-tabs), General Knowledge (12 categories).
5. **Interactive Studios & Games:** Handwriting & Tracing Canvas + 5 interactive arcade games (Memory Match, Drag & Drop Sort, Picture ID, Quiz, Word Puzzle).
6. **Rewards, Parent Dashboard & PWA:** Achievement chest, kid-proof math gate, progress charts, JSON backup/restore, service worker, offline page, icons.
7. **Verification:** TypeScript typecheck, ESLint, production `next build`, and icon/manifest validation.
