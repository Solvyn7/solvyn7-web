import { randomUUID } from "node:crypto";
import { expect, it, vi } from "vitest";
import { connectToDatabase } from "@/lib/db";
import {
  confirmNewsletter,
  requestNewsletterConfirmation,
  unsubscribeNewsletter,
} from "@/lib/newsletter";
import { Subscriber } from "@/models";

const sendEmail = vi.hoisted(() =>
  vi
    .fn<(...args: [{ text: string }]) => Promise<void>>()
    .mockResolvedValue(undefined),
);
vi.mock("server-only", () => ({}));
vi.mock("@/lib/email", () => ({ sendEmail }));

it.skipIf(!process.env.MONGODB_URI)(
  "confirms and unsubscribes a real MongoDB subscriber using the emailed tokens",
  async () => {
    const mongoose = await connectToDatabase();
    const email = `phaseb-${randomUUID()}@example.test`;
    try {
      await requestNewsletterConfirmation(
        email,
        new URL("https://studio.example"),
      );
      const text = sendEmail.mock.calls[0]?.[0].text ?? "";
      const confirmToken =
        text.match(/confirm\?token=([a-f0-9]{64})/)?.[1] ?? "";
      const unsubscribeToken =
        text.match(/unsubscribe\?token=([a-f0-9]{64})/)?.[1] ?? "";
      expect(await Subscriber.findOne({ email }).lean()).toMatchObject({
        status: "pending",
      });
      expect(await confirmNewsletter(confirmToken)).toBe(true);
      expect(await confirmNewsletter(confirmToken)).toBe(false);
      expect(await Subscriber.findOne({ email }).lean()).toMatchObject({
        status: "active",
      });
      expect(await unsubscribeNewsletter(unsubscribeToken)).toBe(true);
      expect(await Subscriber.findOne({ email }).lean()).toMatchObject({
        status: "unsubscribed",
      });
    } finally {
      await Subscriber.deleteOne({ email });
      await mongoose.disconnect();
    }
  },
  20_000,
);
