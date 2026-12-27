# Scaling & Maintenance Guide

Kids Learning World is organized so future expansion requires **small config additions**, never rewrites.

## 1. Architecture Boundaries

```text
src/
├── config/          # Single source of truth: app flags, versions, and Worlds registry
├── data/            # Pure bilingual content + curriculum helpers (registry.ts)
├── lib/
│   ├── db/          # IndexedDB (Dexie.js) schema, migrations, and repository
│   └── sync/        # Future MongoDB Atlas CloudSyncAdapter contract
├── hooks/           # AppContext (live Dexie state) and Web Speech/SFX manager
├── components/      # Reusable UI, mascot, tracing engine, and mini-games
└── app/             # Thin Next.js App Router pages (100% static prerendered)
```

## 2. Adding a New Learning World (e.g., Science)
1. Create `src/data/science.ts` with bilingual (`en` / `gu`) items.
2. Add the route `src/app/science/page.tsx`.
3. Add **one entry** to `WORLDS` in `src/config/worlds.ts` and add `"/science"` to `APP_ROUTES` in `public/sw.js`.
   - The **Home Hub** and **Parent Dashboard progress bars** update automatically.
   - `npm test` automatically verifies every world in `WORLDS` has both a page route and Service Worker precache entry.

## 3. Enabling Standard 1, 2, and 3
1. Tag new lessons/exercises with `grades: ["std-1"]`, `["std-2"]`, or `["std-3"]`.
2. Use `filterByGrade(items, activeProfile.grade)` from `src/data/registry.ts` inside modules that differentiate by class.
3. Flip `features.std1To3Grades: true` in `src/config/app.ts` (and mark the grades `enabled: true` in `src/data/types.ts`).

## 4. Adding a New Language (e.g., Hindi)
1. Expand `Medium` union in `src/data/types.ts` to `"en" | "gu" | "hi"`.
2. Expand `BilingualText` (or rename to `LocalizedText`) with `hi: string`.
3. Add a `hi` dictionary in `src/data/i18n.ts` and bundle `@fontsource/noto-sans-devanagari`.
4. Add voice selection (`hi-IN`) in `src/hooks/useSpeech.ts`.

## 5. Connecting MongoDB Atlas Cloud Sync
1. Implement `CloudSyncAdapter` from `src/lib/sync/types.ts` against Next.js API Route Handlers (`/api/sync/push`, `/api/sync/pull`).
2. Follow the monotonic merge rules in `docs/cloud-sync-roadmap.md`.
3. Flip `features.cloudSync: true` in `src/config/app.ts`.

## 6. Release Checklist
Before pushing any release to `main`:
1. Bump `swCacheVersion` in `src/config/app.ts` AND `CACHE_NAME` in `public/sw.js` if routes or cached assets changed.
2. Run:
   ```bash
   npm test
   npm run typecheck
   npm run lint
   npm run build
   ```
3. Push to `origin/main` (auto-deploys on Vercel once connected to `anilnadiya/kids-learning-world`).
