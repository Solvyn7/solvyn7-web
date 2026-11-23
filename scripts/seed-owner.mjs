import { createHash, randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { z } from "zod";

async function provision() {
  const email = z
    .email()
    .parse(process.env.ADMIN_OWNER_EMAIL?.trim().toLowerCase());
  const uri = process.env.MONGODB_URI;
  const origin = process.env.ADMIN_AUTH_URL;
  if (!uri || !origin)
    throw new Error("MONGODB_URI and ADMIN_AUTH_URL are required.");
  const url = new URL("/admin/invite", origin);

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    const database = mongoose.connection.db;
    if (
      await database.collection("adminUsers").findOne({ studioRole: "owner" })
    ) {
      throw new Error("A studio owner already exists.");
    }
    const token = randomBytes(32).toString("hex");
    const invite = {
      email,
      role: "owner",
      issuedBy: "bootstrap",
      tokenDigest: createHash("sha256").update(token).digest("hex"),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000),
    };
    const result = await database
      .collection("adminInvitations")
      .updateOne(
        {
          _id: "owner-bootstrap",
          $or: [
            { expiresAt: { $lte: new Date() } },
            { expiresAt: { $exists: false } },
          ],
        },
        { $set: invite, $unset: { claimedAt: "" } },
        { upsert: true },
      )
      .catch((error) => {
        if (error?.code === 11000)
          throw new Error("An Owner invite is already active.");
        throw error;
      });
    if (!result.acknowledged)
      throw new Error("Unable to create an Owner invitation.");
    url.searchParams.set("token", token);
    console.log(`Private Owner invitation (expires in 48 hours): ${url.href}`);
  } finally {
    await mongoose.disconnect();
  }
}

provision().catch((error) => {
  console.error(
    error?.message?.startsWith("A studio owner") ||
      error?.message?.startsWith("An Owner invite")
      ? error.message
      : "Could not create an Owner invitation. Check the dashboard environment variables.",
  );
  process.exitCode = 1;
});
