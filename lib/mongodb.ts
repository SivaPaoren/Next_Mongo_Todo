import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please set MONGODB_URI in your environment (.env.local).");
}

// Avoid re-creating connections in dev/hot-reload
let cached: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } =
  (global as any).mongooseConn || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, { dbName: "simple_todo" });
  }
  cached.conn = await cached.promise;
  (global as any).mongooseConn = cached;
  return cached.conn;
}
