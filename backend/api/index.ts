import type { IncomingMessage, ServerResponse } from "http";
import app from "../src/app";
import { ensureDefaultAdmin } from "../src/database/default-admin.seed";
import { loadLoginSecret } from "../src/database/login-secret";
import { connectToMongoDB } from "../src/database/mongodb";

// Vercel calls this file for every request. index.ts is still used locally and in Docker.
let ready: Promise<void> | undefined;

async function prepare() {
  if (!process.env.MONGODB_URL && !process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");

  await connectToMongoDB();
  // The fallback secret in the code is public, so the online API never uses it.
  if (!process.env.JWT_SECRET) await loadLoginSecret();
  if (process.env.DEFAULT_ADMIN_PASSWORD) await ensureDefaultAdmin();
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  // Browser permission checks do not need the database.
  if (req.method !== "OPTIONS") {
    try {
      ready ??= prepare();
      await ready;
    } catch (error) {
      ready = undefined;
      console.error("Backend is not ready:", error);
      res.statusCode = 503;
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ success: false, message: "The service is not available right now. Please try again soon." }));
      return;
    }
  }

  app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
