import "server-only";
import { createHmac } from "node:crypto";
import { adminDatabase } from "./invitations";

const windowMs = 15 * 60 * 1000;
type AttemptWindow = { _id: string; count: number; expiresAt: Date };
let ttlIndex: Promise<string> | undefined;

export async function reservePasswordAttempt(email: string, secret: string) {
  const attempts = (await adminDatabase()).collection<AttemptWindow>(
    "adminPasswordAttempts",
  );
  ttlIndex ??= attempts
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
    .catch((error: unknown) => {
      ttlIndex = undefined;
      throw error;
    });
  await ttlIndex;
  const bucket = Math.floor(Date.now() / windowMs);
  const key = createHmac("sha256", secret)
    .update(`${bucket}:${email.trim().toLowerCase()}`)
    .digest("hex");
  const record = await attempts.findOneAndUpdate(
    { _id: key },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date((bucket + 1) * windowMs) },
    },
    { upsert: true, returnDocument: "after" },
  );
  return {
    allowed: Boolean(record && record.count <= 8),
    async reset() {
      await attempts.deleteOne({ _id: key });
    },
  };
}
