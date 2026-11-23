import { createHash, randomBytes } from "node:crypto";
import { expect, test } from "@playwright/test";
import mongoose from "mongoose";

test("an emailed link confirms consent only after pressing the confirmation button", async ({
  page,
}) => {
  const uri = process.env.MONGODB_URI;
  test.skip(!uri, "Run this test with a temporary MongoDB database.");
  const connection = await mongoose.createConnection(uri!).asPromise();
  const token = randomBytes(32).toString("hex");
  const subscribers = connection.collection("subscribers");
  const { insertedId } = await subscribers.insertOne({
    email: `browser-${token.slice(0, 20)}@example.test`,
    status: "pending",
    confirmationDigest: createHash("sha256").update(token).digest("hex"),
    confirmationExpiresAt: new Date(Date.now() + 60_000),
  });
  try {
    await page.goto(`/newsletter/confirm?token=${token}`);
    expect((await subscribers.findOne({ _id: insertedId }))?.status).toBe(
      "pending",
    );
    await page.getByRole("button", { name: "Confirm subscription" }).click();
    await expect(page.getByRole("status")).toContainText(
      "Your subscription is confirmed.",
    );
    expect((await subscribers.findOne({ _id: insertedId }))?.status).toBe(
      "active",
    );
  } finally {
    await subscribers.deleteOne({ _id: insertedId });
    await connection.close();
  }
});
