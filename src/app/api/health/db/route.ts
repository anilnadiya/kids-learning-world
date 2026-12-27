import { NextResponse } from "next/server";
import { getMongoDb, isMongoConfigured } from "@/lib/db/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        connected: false,
        configured: false,
        message: "MONGODB_URI is not set. Add it to .env.local (local) or Vercel Env Vars.",
      },
      { status: 503 }
    );
  }

  try {
    const db = await getMongoDb();
    await db.command({ ping: 1 });
    const collections = await db.listCollections({}, { nameOnly: true }).toArray();
    return NextResponse.json({
      connected: true,
      configured: true,
      database: db.databaseName,
      collections: collections.map((c) => c.name).sort(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database connection failed";
    return NextResponse.json({ connected: false, configured: true, error: message }, { status: 500 });
  }
}
