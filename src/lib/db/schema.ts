import Dexie, { type EntityTable } from "dexie";
import type {
  AchievementRecord,
  ActivityRecord,
  AppSettings,
  ChildProfile,
  ProgressRecord,
  SyncQueueItem,
} from "@/data/types";

class KidsLearningDB extends Dexie {
  profiles!: EntityTable<ChildProfile, "id">;
  progress!: EntityTable<ProgressRecord, "id">;
  activities!: EntityTable<ActivityRecord, "id">;
  achievements!: EntityTable<AchievementRecord, "id">;
  settings!: EntityTable<AppSettings, "key">;
  syncQueue!: EntityTable<SyncQueueItem, "id">;

  constructor() {
    super("KidsLearningWorldDB");
    this.version(1).stores({
      profiles: "id, name, grade, medium, updatedAt",
      progress: "id, profileId, [profileId+module], [profileId+module+category], updatedAt",
      activities: "id, profileId, module, timestamp",
      achievements: "id, profileId, badgeId, unlockedAt",
      settings: "key",
      syncQueue: "id, entityType, synced, createdAt",
    });
    this.version(2).stores({
      profiles: "id, name, grade, medium, createdAt, updatedAt",
      progress: "id, profileId, [profileId+module], [profileId+module+category], updatedAt",
      activities: "id, profileId, module, timestamp",
      achievements: "id, profileId, badgeId, unlockedAt",
      settings: "key",
      syncQueue: "id, entityType, synced, createdAt",
    });
  }
}

// Lazy singleton prevents IndexedDB errors during Next.js SSR/static prerendering.
let dbInstance: KidsLearningDB | null = null;

export function getDb(): KidsLearningDB {
  if (!dbInstance) {
    dbInstance = new KidsLearningDB();
  }
  return dbInstance;
}
