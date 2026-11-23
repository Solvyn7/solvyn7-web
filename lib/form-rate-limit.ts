import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { connectToDatabase } from "./db";

const windowMs = 15 * 60 * 1000;
const maxAttempts = 8;
type Counter = { _id: string; attempts: number; expiresAt: Date };
let ttlIndex: Promise<string> | undefined;

export async function allowFormSubmission(
  kind: string,
  forwardedFor: string | null,
) {
  const secret = process.env.FORM_RATE_LIMIT_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("FORM_RATE_LIMIT_SECRET must be at least 32 characters.");
  const candidate = forwardedFor?.split(",")[0].trim() ?? "";
  const identity = isIP(candidate) ? candidate : "unidentified";
  const database = (await connectToDatabase()).connection.db;
  if (!database) throw new Error("MongoDB connection is unavailable.");
  const counters = database.collection<Counter>("formRateLimits");
  ttlIndex ??= counters
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
    .catch((error: unknown) => {
      ttlIndex = undefined;
      throw error;
    });
  await ttlIndex;

  const bucket = Math.floor(Date.now() / windowMs);
  const key = createHmac("sha256", secret)
    .update(`${kind}:${identity}:${bucket}`)
    .digest("hex");
  const counter = await counters.findOneAndUpdate(
    { _id: key },
    {
      $inc: { attempts: 1 },
      $setOnInsert: { expiresAt: new Date((bucket + 1) * windowMs) },
    },
    { upsert: true, returnDocument: "after" },
  );
  return Boolean(counter && counter.attempts <= maxAttempts);
}
