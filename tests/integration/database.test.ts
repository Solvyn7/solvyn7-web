import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { connectToDatabase } from "../../lib/db";

it.skipIf(!process.env.MONGODB_URI)(
  "pings the configured MongoDB database",
  async () => {
    const mongoose = await connectToDatabase();
    try {
      const database = mongoose.connection.db;
      if (!database) throw new Error("MongoDB connected without a database.");
      expect(await database.command({ ping: 1 })).toMatchObject({ ok: 1 });
    } finally {
      await mongoose.disconnect();
    }
  },
  10_000,
);
