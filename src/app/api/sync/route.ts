import { NextResponse } from "next/server";
import { z } from "zod";
import { getMongoDb, isMongoConfigured } from "@/lib/db/mongodb";

export const dynamic = "force-dynamic";

const syncPushSchema = z.object({
  profiles: z.array(z.record(z.unknown())).default([]),
  progress: z.array(z.record(z.unknown())).default([]),
  achievements: z.array(z.record(z.unknown())).default([]),
  activities: z.array(z.record(z.unknown())).default([]),
});

/**
 * Temporary Phase 1 sync endpoint (no auth yet — personal/dev testing only!).
 * Uses monotonic merges so earned stars & completed lessons are never lost.
 */
export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: false, error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const data = syncPushSchema.parse(body);
    const db = await getMongoDb();

    let synced = 0;

    for (const profile of data.profiles) {
      const id = String(profile.id ?? "");
      if (!id) continue;
      const { stars, ...rest } = profile;
      await db.collection("child_profiles").updateOne(
        { id },
        {
          $set: rest,
          $max: { stars: Number(stars ?? 0) },
        },
        { upsert: true }
      );
      synced += 1;
    }

    for (const row of data.progress) {
      const id = String(row.id ?? "");
      if (!id) continue;
      await db.collection("progress").updateOne(
        { id },
        {
          $set: {
            profileId: row.profileId,
            module: row.module,
            category: row.category,
            itemId: row.itemId,
            completed: Boolean(row.completed),
            updatedAt: row.updatedAt,
          },
          $max: {
            score: Number(row.score ?? 0),
            bestScore: Number(row.bestScore ?? 0),
            starsEarned: Number(row.starsEarned ?? 0),
            attempts: Number(row.attempts ?? 0),
          },
        },
        { upsert: true }
      );
      synced += 1;
    }

    for (const badge of data.achievements) {
      const id = String(badge.id ?? "");
      if (!id) continue;
      await db.collection("achievements").updateOne({ id }, { $setOnInsert: badge }, { upsert: true });
      synced += 1;
    }

    for (const act of data.activities) {
      const id = String(act.id ?? "");
      if (!id) continue;
      await db.collection("activities").updateOne({ id }, { $setOnInsert: act }, { upsert: true });
      synced += 1;
    }

    return NextResponse.json({
      ok: true,
      database: db.databaseName,
      syncedCount: synced,
      serverTimestamp: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Sync failed";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: false, error: "MONGODB_URI is not configured." }, { status: 503 });
  }

  try {
    const db = await getMongoDb();
    const [profiles, progress, achievements, activities] = await Promise.all([
      db.collection("child_profiles").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("progress").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("achievements").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("activities").find({}, { projection: { _id: 0 } }).sort({ timestamp: -1 }).limit(100).toArray(),
    ]);

    return NextResponse.json({
      ok: true,
      database: db.databaseName,
      profiles,
      progress,
      achievements,
      activities,
      serverTimestamp: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Pull failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
