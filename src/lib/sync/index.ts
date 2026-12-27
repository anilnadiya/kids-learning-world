import { getDb } from "@/lib/db/schema";

export type { CloudSyncAdapter, SyncPullResponse, SyncPushPayload } from "./types";

/**
 * Returns the number of local changes waiting in IndexedDB's syncQueue
 * for future MongoDB Atlas synchronization.
 */
export async function getPendingSyncCount(): Promise<number> {
  const db = getDb();
  return db.syncQueue.where("synced").equals(0).count();
}
