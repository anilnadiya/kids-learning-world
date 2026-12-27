import type {
  AchievementRecord,
  ActivityRecord,
  ChildProfile,
  ProgressRecord,
  SyncQueueItem,
} from "@/data/types";

/**
 * Contract for the future MongoDB Atlas Cloud Sync adapter.
 * Implementing this interface lets the app sync seamlessly without
 * changing any UI component or Dexie repository call sites.
 */
export interface SyncPushPayload {
  parentAccountId: string;
  deviceId: string;
  items: SyncQueueItem[];
}

export interface SyncPullResponse {
  serverTimestamp: string;
  profiles: ChildProfile[];
  progress: ProgressRecord[];
  achievements: AchievementRecord[];
  activities: ActivityRecord[];
}

export interface CloudSyncAdapter {
  pushQueue(payload: SyncPushPayload): Promise<{ acknowledgedIds: string[] }>;
  pullChanges(sinceIso: string | null): Promise<SyncPullResponse>;
}
