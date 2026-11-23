import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { connectToDatabase } from "@/lib/db";
import type { Actor } from "./auth";
import type { StudioRole } from "./permissions";

export type Invitation = {
  _id: string;
  email: string;
  role: StudioRole;
  tokenDigest: string;
  expiresAt: Date;
  issuedBy: string;
  claimedAt?: Date;
};

export function digestInvitation(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function adminDatabase() {
  const database = (await connectToDatabase()).connection.db;
  if (!database) throw new Error("Dashboard database unavailable.");
  return database;
}

export async function invitations() {
  const collection = (await adminDatabase()).collection<Invitation>(
    "adminInvitations",
  );
  await Promise.all([
    collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    collection.createIndex({ tokenDigest: 1 }, { unique: true }),
  ]);
  return collection;
}

export async function issueInvitation(
  actor: Actor,
  email: string,
  role: Exclude<StudioRole, "owner">,
) {
  const database = await adminDatabase();
  if (
    await database
      .collection("adminUsers")
      .findOne({ email }, { projection: { _id: 1 } })
  ) {
    throw new Error("This address already has an account.");
  }
  const token = randomBytes(32).toString("hex");
  const now = new Date();
  await (
    await invitations()
  ).updateOne(
    { _id: email },
    {
      $set: {
        email,
        role,
        tokenDigest: digestInvitation(token),
        expiresAt: new Date(now.getTime() + 48 * 60 * 60 * 1000),
        issuedBy: actor.id,
      },
      $unset: { claimedAt: "" },
    },
    { upsert: true },
  );
  await database.collection("activityLogs").insertOne({
    actorId: actor.id,
    action: "invite",
    entityType: "adminUsers",
    summary: "Issued a dashboard invitation.",
    at: now,
    createdAt: now,
    updatedAt: now,
  });
  return token;
}

export async function claimInvitation(token: string) {
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  const collection = await invitations();
  return collection.findOneAndUpdate(
    {
      tokenDigest: digestInvitation(token),
      expiresAt: { $gt: new Date() },
      claimedAt: { $exists: false },
    },
    { $set: { claimedAt: new Date() } },
    { returnDocument: "after" },
  );
}
