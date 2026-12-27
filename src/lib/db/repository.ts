import { z } from "zod";
import { ACHIEVEMENTS, type AchievementDef, type AchievementStats } from "@/data/achievements";
import type {
  AchievementRecord,
  ActivityRecord,
  AppSettings,
  ChildProfile,
  GradeId,
  Medium,
  ModuleId,
  ProgressRecord,
} from "@/data/types";
import { computeNextStreak, createId, getTodayKey } from "@/lib/utils";
import { getDb } from "./schema";

export const profileInputSchema = z.object({
  name: z.string().trim().min(1, "Please enter a name").max(24, "Name is too long"),
  avatarId: z.string().min(1),
  themeColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  medium: z.enum(["en", "gu"]),
  grade: z.enum(["nursery", "jr-kg", "sr-kg", "std-1", "std-2", "std-3"]),
});

export type ProfileInput = z.infer<typeof profileInputSchema>;

const backupSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string(),
  profiles: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      avatarId: z.string(),
      themeColor: z.string(),
      medium: z.enum(["en", "gu"]),
      grade: z.enum(["nursery", "jr-kg", "sr-kg", "std-1", "std-2", "std-3"]),
      stars: z.number().nonnegative(),
      streakDays: z.number().nonnegative(),
      lastActiveDate: z.string(),
      createdAt: z.string(),
      updatedAt: z.string(),
    })
  ),
  progress: z.array(
    z.object({
      id: z.string(),
      profileId: z.string(),
      module: z.enum(["english", "gujarati", "math", "gk", "games", "tracing"]),
      category: z.string(),
      itemId: z.string(),
      completed: z.boolean(),
      score: z.number(),
      bestScore: z.number(),
      starsEarned: z.number(),
      attempts: z.number(),
      updatedAt: z.string(),
    })
  ),
  activities: z.array(
    z.object({
      id: z.string(),
      profileId: z.string(),
      module: z.enum(["english", "gujarati", "math", "gk", "games", "tracing"]),
      category: z.string(),
      title: z.string(),
      starsEarned: z.number(),
      timestamp: z.string(),
    })
  ),
  achievements: z.array(
    z.object({
      id: z.string(),
      profileId: z.string(),
      badgeId: z.string(),
      unlockedAt: z.string(),
    })
  ),
});

export const DEFAULT_SETTINGS: AppSettings = {
  key: "app",
  activeProfileId: null,
  soundEnabled: true,
  speechEnabled: true,
  speechRate: 0.88,
  reducedMotion: false,
  updatedAt: new Date(0).toISOString(),
};

async function enqueueSync(
  entityType: "profile" | "progress" | "achievement" | "activity",
  entityId: string,
  operation: "upsert" | "delete",
  payload: unknown
) {
  const db = getDb();
  await db.syncQueue.put({
    id: createId(),
    entityType,
    entityId,
    operation,
    payload: JSON.stringify(payload),
    createdAt: new Date().toISOString(),
    synced: 0,
  });
}

export async function getSettings(): Promise<AppSettings> {
  const db = getDb();
  const existing = await db.settings.get("app");
  if (existing) return existing;
  const fresh: AppSettings = { ...DEFAULT_SETTINGS, updatedAt: new Date().toISOString() };
  await db.settings.put(fresh);
  return fresh;
}

export async function updateSettings(partial: Partial<Omit<AppSettings, "key">>): Promise<AppSettings> {
  const db = getDb();
  const current = await getSettings();
  const next: AppSettings = {
    ...current,
    ...partial,
    key: "app",
    updatedAt: new Date().toISOString(),
  };
  await db.settings.put(next);
  return next;
}

export async function createProfile(input: ProfileInput): Promise<ChildProfile> {
  const parsed = profileInputSchema.parse(input);
  const db = getDb();
  const now = new Date().toISOString();
  const profile: ChildProfile = {
    id: createId(),
    name: parsed.name,
    avatarId: parsed.avatarId,
    themeColor: parsed.themeColor,
    medium: parsed.medium as Medium,
    grade: parsed.grade as GradeId,
    stars: 0,
    streakDays: 1,
    lastActiveDate: getTodayKey(),
    createdAt: now,
    updatedAt: now,
  };
  await db.profiles.put(profile);
  await updateSettings({ activeProfileId: profile.id });
  await enqueueSync("profile", profile.id, "upsert", profile);
  return profile;
}

export async function updateProfile(
  id: string,
  partial: Partial<ProfileInput>
): Promise<ChildProfile | null> {
  const db = getDb();
  const existing = await db.profiles.get(id);
  if (!existing) return null;
  const updated: ChildProfile = {
    ...existing,
    ...partial,
    updatedAt: new Date().toISOString(),
  };
  await db.profiles.put(updated);
  await enqueueSync("profile", updated.id, "upsert", updated);
  return updated;
}

export async function deleteProfile(id: string): Promise<void> {
  const db = getDb();
  await db.transaction(
    "rw",
    [db.profiles, db.progress, db.activities, db.achievements, db.settings, db.syncQueue],
    async () => {
      await db.profiles.delete(id);
      await db.progress.where("profileId").equals(id).delete();
      await db.activities.where("profileId").equals(id).delete();
      await db.achievements.where("profileId").equals(id).delete();
      await enqueueSync("profile", id, "delete", { id });

      const settings = await db.settings.get("app");
      if (settings?.activeProfileId === id) {
        const remaining = await db.profiles.toArray();
        await db.settings.put({
          ...settings,
          activeProfileId: remaining[0]?.id ?? null,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  );
}

export async function setActiveProfile(profileId: string): Promise<void> {
  await updateSettings({ activeProfileId: profileId });
}

export interface RecordCompletionInput {
  profileId: string;
  module: ModuleId;
  category: string;
  itemId: string;
  title: string;
  score?: number;
  starsReward?: number;
}

export interface RecordCompletionResult {
  awardedStars: number;
  alreadyCompleted: boolean;
  newlyUnlockedBadges: AchievementDef[];
}

export async function recordCompletion(
  input: RecordCompletionInput
): Promise<RecordCompletionResult> {
  const db = getDb();
  const now = new Date().toISOString();
  const progressId = `${input.profileId}:${input.module}:${input.itemId}`;
  const score = input.score ?? 100;
  const reward = input.starsReward ?? 1;

  const existing = await db.progress.get(progressId);
  const alreadyCompleted = Boolean(existing?.completed);
  // First completion gives full reward; replays still reward 1 star for practice games (score > 0).
  const awardedStars = alreadyCompleted ? (input.module === "games" ? 1 : 0) : reward;

  const progressRecord: ProgressRecord = {
    id: progressId,
    profileId: input.profileId,
    module: input.module,
    category: input.category,
    itemId: input.itemId,
    completed: true,
    score,
    bestScore: Math.max(existing?.bestScore ?? 0, score),
    starsEarned: (existing?.starsEarned ?? 0) + awardedStars,
    attempts: (existing?.attempts ?? 0) + 1,
    updatedAt: now,
  };

  await db.progress.put(progressRecord);
  await enqueueSync("progress", progressId, "upsert", progressRecord);

  const profile = await db.profiles.get(input.profileId);
  let updatedStars = profile?.stars ?? 0;
  let updatedStreak = profile?.streakDays ?? 1;

  if (profile) {
    updatedStars = profile.stars + awardedStars;
    updatedStreak = computeNextStreak(profile.lastActiveDate, profile.streakDays);
    const updatedProfile: ChildProfile = {
      ...profile,
      stars: updatedStars,
      streakDays: updatedStreak,
      lastActiveDate: getTodayKey(),
      updatedAt: now,
    };
    await db.profiles.put(updatedProfile);
    await enqueueSync("profile", updatedProfile.id, "upsert", updatedProfile);
  }

  if (awardedStars > 0 || !alreadyCompleted) {
    const activity: ActivityRecord = {
      id: createId(),
      profileId: input.profileId,
      module: input.module,
      category: input.category,
      title: input.title,
      starsEarned: awardedStars,
      timestamp: now,
    };
    await db.activities.put(activity);
    await enqueueSync("activity", activity.id, "upsert", activity);
  }

  // Evaluate newly unlocked achievements
  const allProgress = await db.progress.where("profileId").equals(input.profileId).toArray();
  const byModule: Record<ModuleId, number> = {
    english: 0,
    gujarati: 0,
    math: 0,
    gk: 0,
    games: 0,
    tracing: 0,
  };
  let completedCount = 0;
  for (const row of allProgress) {
    if (row.completed) {
      completedCount += 1;
      byModule[row.module] = (byModule[row.module] ?? 0) + 1;
    }
  }

  const stats: AchievementStats = {
    stars: updatedStars,
    streakDays: updatedStreak,
    completedCount,
    byModule,
  };

  const unlockedExisting = await db.achievements
    .where("profileId")
    .equals(input.profileId)
    .toArray();
  const unlockedSet = new Set(unlockedExisting.map((u) => u.badgeId));

  const newlyUnlockedBadges: AchievementDef[] = [];
  for (const def of ACHIEVEMENTS) {
    if (!unlockedSet.has(def.id) && def.check(stats)) {
      const rec: AchievementRecord = {
        id: `${input.profileId}:${def.id}`,
        profileId: input.profileId,
        badgeId: def.id,
        unlockedAt: now,
      };
      await db.achievements.put(rec);
      await enqueueSync("achievement", rec.id, "upsert", rec);
      newlyUnlockedBadges.push(def);
    }
  }

  return { awardedStars, alreadyCompleted, newlyUnlockedBadges };
}

export async function exportBackupJson(): Promise<string> {
  const db = getDb();
  const [profiles, progress, activities, achievements] = await Promise.all([
    db.profiles.toArray(),
    db.progress.toArray(),
    db.activities.toArray(),
    db.achievements.toArray(),
  ]);
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      profiles,
      progress,
      activities,
      achievements,
    },
    null,
    2
  );
}

export async function importBackupJson(rawJson: string): Promise<{ profilesCount: number }> {
  const parsedJson = JSON.parse(rawJson);
  const data = backupSchema.parse(parsedJson);
  const db = getDb();

  await db.transaction(
    "rw",
    [db.profiles, db.progress, db.activities, db.achievements, db.settings],
    async () => {
      if (data.profiles.length) await db.profiles.bulkPut(data.profiles);
      if (data.progress.length) await db.progress.bulkPut(data.progress);
      if (data.activities.length) await db.activities.bulkPut(data.activities);
      if (data.achievements.length) await db.achievements.bulkPut(data.achievements);
      const settings = await db.settings.get("app");
      if (!settings?.activeProfileId && data.profiles[0]) {
        await db.settings.put({
          ...DEFAULT_SETTINGS,
          ...settings,
          activeProfileId: data.profiles[0].id,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  );
  return { profilesCount: data.profiles.length };
}

export async function resetAllData(): Promise<void> {
  const db = getDb();
  await db.transaction(
    "rw",
    [db.profiles, db.progress, db.activities, db.achievements, db.settings, db.syncQueue],
    async () => {
      await Promise.all([
        db.profiles.clear(),
        db.progress.clear(),
        db.activities.clear(),
        db.achievements.clear(),
        db.syncQueue.clear(),
        db.settings.put({ ...DEFAULT_SETTINGS, updatedAt: new Date().toISOString() }),
      ]);
    }
  );
}
