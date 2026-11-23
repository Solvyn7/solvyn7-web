import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { expect, it, vi } from "vitest";
import { connectToDatabase } from "@/lib/db";
import {
  listRecords,
  permitsRecord,
  saveRecord,
  visibleColumns,
} from "@/lib/admin/records";
import type { Actor } from "@/lib/admin/auth";
import { readPublicPost } from "@/lib/studio-content";

vi.mock("server-only", () => ({}));

function actor(role: Actor["role"]): Actor {
  return {
    role,
    id: new mongoose.Types.ObjectId().toHexString(),
    name: "Test account",
    email: "dashboard@example.test",
    twoFactorEnabled: true,
  };
}

function input(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

it.skipIf(process.env.ADMIN_E2E !== "1")(
  "writes records and audit entries together and publishes scheduled data safely",
  async () => {
    const connected = await connectToDatabase();
    const database = connected.connection.db!;
    const owner = actor("owner");
    const viewer = actor("viewer");
    const editor = actor("editor");
    const slug = "dashboard-check-" + randomUUID();
    const post = input({
      title: "Dashboard check",
      slug,
      body: "A local test draft",
      category: "Studio",
      status: "published",
    });
    const ids: mongoose.Types.ObjectId[] = [];
    try {
      await expect(saveRecord("journal", editor, "new", post)).rejects.toThrow(
        "Owner or Admin",
      );
      await expect(saveRecord("products", viewer, "new", post)).rejects.toThrow(
        "can’t edit",
      );
      const journalId = new mongoose.Types.ObjectId(
        await saveRecord("journal", owner, "new", post),
      );
      ids.push(journalId);
      expect(await readPublicPost(slug)).toMatchObject({
        title: "Dashboard check",
      });
      expect(
        (
          await database
            .collection("activityLogs")
            .findOne({ entityId: journalId })
        )?.action,
      ).toBe("create");
      expect(
        permitsRecord(
          editor,
          "journal",
          { authorId: owner.id, status: "draft" },
          true,
        ),
      ).toBe(false);

      const privateFields = visibleColumns("inquiries", viewer).map(
        ([key]) => key,
      );
      expect(privateFields).toEqual(["createdAt", "type", "status"]);
      const { rows } = await listRecords("inquiries", viewer);
      expect(rows.every((record) => !("email" in record))).toBe(true);
    } finally {
      await database
        .collection("activityLogs")
        .deleteMany({ entityId: { $in: ids } });
      await database.collection("posts").deleteMany({ _id: { $in: ids } });
      await connected.disconnect();
    }
  },
  30000,
);
