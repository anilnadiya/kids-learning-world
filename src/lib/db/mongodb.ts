import { MongoClient, type Db } from "mongodb";

declare global {
  var _klwMongoClientPromise: Promise<MongoClient> | undefined;
}

const DB_NAME = process.env.MONGODB_DB || "kids_learning_world";

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

/**
 * Serverless-safe cached MongoClient connection to live MongoDB Atlas.
 * No local MongoDB installation is required.
 */
export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!global._klwMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 8000,
    });
    global._klwMongoClientPromise = client.connect();
  }

  return global._klwMongoClientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const client = await getMongoClient();
  return client.db(DB_NAME);
}
