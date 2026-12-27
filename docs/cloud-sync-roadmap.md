# Future Cloud Sync Roadmap (MongoDB Atlas)

Kids Learning World is designed **local-first**. Phase 1 stores everything in IndexedDB via Dexie.js so families can learn instantaneously and offline on free-tier hosting.

When you are ready to synchronize progress across multiple devices (phone, tablet, school computer), follow this minimal upgrade path without touching any learning UI components:

## 1. Environment & Stack
- **Database:** MongoDB Atlas Free Tier (M0 cluster, 512 MB — sufficient for tens of thousands of child profiles and progress logs).
- **Auth:** Parent-only authentication (e.g., Auth.js with Google / Email Magic Link). Children never create passwords or emails.
- **API:** Next.js App Router Route Handlers (`src/app/api/sync/route.ts`, `src/app/api/profiles/route.ts`).

## 2. MongoDB Collections (mirroring Dexie tables)
- `users`: `{ _id, email, name, createdAt }`
- `childProfiles`: `{ _id (client UUID), parentId, name, avatarId, themeColor, medium, grade, stars, streakDays, lastActiveDate, updatedAt }`
- `progress`: `{ _id (profileId:module:itemId), parentId, profileId, module, category, itemId, completed, score, starsEarned, attempts, bestScore, updatedAt }`
- `achievements`: `{ _id (profileId:badgeId), parentId, profileId, badgeId, unlockedAt }`
- `activities`: `{ _id (UUID), parentId, profileId, module, category, title, starsEarned, durationSeconds, timestamp }` (optional TTL index for 1-year retention)

## 3. Sync Algorithm (Conflict-Free & Offline-Safe)
Every local write in `src/lib/db/repository.ts` already calls `enqueueSync(...)` to append a record to the `syncQueue` table.

1. **Push:** When online (`navigator.onLine`), batch unsynced `syncQueue` items and `POST /api/sync/push` with parent session token.
2. **Pull:** Send `?since=<lastSyncedAt>` to `GET /api/sync/pull` and upsert newer records into Dexie.
3. **Merge Rules:**
   - **Profiles:** Last-write-wins using ISO `updatedAt` (with `stars` taking `Math.max` to never lose earned stars!).
   - **Progress:** Monotonic merge — `completed = a.completed || b.completed`, `bestScore = Math.max(...)`, `starsEarned = Math.max(...)`, `attempts = Math.max(...)`.
   - **Achievements:** Union set (once unlocked, always unlocked).
4. **Security & Privacy (COPPA/DPDP-friendly):**
   - Collect zero PII from children (first name/nickname + avatar only).
   - Never add third-party ad SDKs or behavioral trackers.
   - Keep full JSON export/delete controls in the Parent Dashboard.
