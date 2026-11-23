import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { connectToDatabase } from "./db";
import { sendEmail } from "./email";
import { absoluteSiteUrl } from "./seo";
import { Subscriber } from "@/models";

export const newsletterConsent =
  "I agree to receive occasional email updates from SOLVYN7.";
export const newsletterSignupSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  consent: z.literal("on"),
});

function digest(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function isToken(token: string) {
  return /^[a-f0-9]{64}$/.test(token);
}

export async function requestNewsletterConfirmation(
  email: string,
  origin: URL,
) {
  await connectToDatabase();
  await Subscriber.init();
  if (await Subscriber.exists({ email, status: "active" })) return;

  const token = randomBytes(32).toString("hex");
  const optOut = randomBytes(32).toString("hex");
  const confirmationDigest = digest(token);
  try {
    const record = await Subscriber.findOneAndUpdate(
      { email, status: { $ne: "active" } },
      {
        $set: {
          status: "pending",
          source: "website",
          consent: { text: newsletterConsent, at: new Date() },
          confirmationDigest,
          confirmationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          unsubscribeDigest: digest(optOut),
        },
        $setOnInsert: { email },
      },
      { upsert: true, returnDocument: "after" },
    );
    if (!record) throw new Error("Could not save newsletter request.");
  } catch (error) {
    if (
      typeof error === "object" &&
      error &&
      "code" in error &&
      error.code === 11000 &&
      (await Subscriber.exists({ email, status: "active" }))
    )
      return;
    throw error;
  }

  const confirmation = new URL(absoluteSiteUrl(origin, "/newsletter/confirm"));
  confirmation.searchParams.set("token", token);
  const unsubscribe = new URL(
    absoluteSiteUrl(origin, "/newsletter/unsubscribe"),
  );
  unsubscribe.searchParams.set("token", optOut);

  await sendEmail({
    to: email,
    subject: "Confirm your SOLVYN7 newsletter subscription",
    text: `Confirm your subscription within 24 hours: ${confirmation.href}\n\nIf you did not request this, ignore this email or cancel the request: ${unsubscribe.href}`,
  });
}

export async function confirmNewsletter(token: string) {
  if (!isToken(token)) return false;
  await connectToDatabase();
  const result = await Subscriber.updateOne(
    {
      status: "pending",
      confirmationDigest: digest(token),
      confirmationExpiresAt: { $gt: new Date() },
    },
    {
      $set: { status: "active" },
      $unset: { confirmationDigest: "", confirmationExpiresAt: "" },
    },
  );
  return result.modifiedCount === 1;
}

export async function unsubscribeNewsletter(token: string) {
  if (!isToken(token)) return false;
  await connectToDatabase();
  const result = await Subscriber.updateOne(
    { unsubscribeDigest: digest(token) },
    {
      $set: { status: "unsubscribed" },
      $unset: { confirmationDigest: "", confirmationExpiresAt: "" },
    },
  );
  return result.matchedCount === 1;
}
