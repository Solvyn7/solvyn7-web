import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { expect, it, vi } from "vitest";
import type { Actor } from "@/lib/admin/auth";
import { reservePasswordAttempt } from "@/lib/admin/login-limiter";
import { exportRecords, listRecords, saveRecord } from "@/lib/admin/records";
import { connectToDatabase } from "@/lib/db";
import { readCaseStudy, readOpenJobs } from "@/lib/studio-content";

vi.mock("server-only", () => ({}));

function input(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

it.skipIf(process.env.ADMIN_E2E !== "1")(
  "checks dashboard mutations, placeholder publication, and login lockout",
  async () => {
    const uri = new URL(
      process.env.MONGODB_URI ?? "mongodb://invalid.invalid/",
    );
    expect(
      uri.hostname === "127.0.0.1" &&
        uri.pathname.startsWith("/solvyn7_phasec"),
    ).toBe(true);
    const connection = await connectToDatabase();
    const database = connection.connection.db!;
    const marker = "workflow-" + randomUUID();
    const id = new mongoose.Types.ObjectId().toHexString();
    const owner: Actor = {
      id,
      email: marker + "@example.test",
      name: "Workflow Owner",
      role: "owner",
      twoFactorEnabled: true,
    };
    const viewer: Actor = { ...owner, role: "viewer" };
    const records: { collection: string; id: mongoose.Types.ObjectId }[] = [];

    function remember(
      collection: string,
      value: string | mongoose.Types.ObjectId,
    ) {
      const objectId =
        typeof value === "string" ? new mongoose.Types.ObjectId(value) : value;
      records.push({ collection, id: objectId });
      return objectId.toHexString();
    }

    try {
      const product = input({
        name: marker,
        slug: marker,
        status: "coming_soon",
        visible: "on",
        isPlaceholder: "on",
        oneLiner: "Test draft copy",
      });
      await expect(
        saveRecord("products", owner, "new", product),
      ).rejects.toThrow("placeholder acknowledgment");
      product.set("acknowledgePlaceholder", "on");
      await saveRecord("products", owner, "new", product).then((recordId) =>
        remember("products", recordId),
      );

      const study = input({
        productSlug: marker,
        problem: "A verified test problem.",
        results: "Draft results",
        resultsPlaceholder: "on",
        published: "on",
      });
      await expect(
        saveRecord("case-studies", owner, "new", study),
      ).rejects.toThrow("placeholder acknowledgment");
      study.set("acknowledgePlaceholder", "on");
      await saveRecord("case-studies", owner, "new", study).then((recordId) =>
        remember("caseStudies", recordId),
      );
      expect(await readCaseStudy(marker)).toEqual({
        sections: [
          {
            key: "problem",
            body: "A verified test problem.",
            isPlaceholder: false,
          },
        ],
      });

      const inquiry = await database
        .collection("inquiries")
        .insertOne({
          name: marker,
          email: owner.email,
          type: "contact",
          status: "new",
          message: "Private note example",
        });
      await saveRecord(
        "inquiries",
        owner,
        remember("inquiries", inquiry.insertedId),
        input({ status: "replied", newNote: "A private admin note." }),
      );
      expect(
        (
          await database
            .collection("inquiries")
            .findOne({ _id: inquiry.insertedId })
        )?.notes?.[0]?.body,
      ).toBe("A private admin note.");
      await expect(exportRecords("inquiries", viewer)).rejects.toThrow(
        "can’t export",
      );
      expect(
        (await exportRecords("inquiries", owner)).columns.map(([key]) => key),
      ).toContain("message");

      await saveRecord(
        "jobs",
        owner,
        "new",
        input({
          title: marker,
          type: "Contract",
          location: "Remote",
          description: "A test listing.",
          status: "open",
        }),
      ).then((recordId) => remember("jobs", recordId));
      expect((await readOpenJobs()).some(({ title }) => title === marker)).toBe(
        true,
      );

      const application = await database
        .collection("applications")
        .insertOne({ name: marker, email: owner.email, status: "new" });
      await saveRecord(
        "applications",
        owner,
        remember("applications", application.insertedId),
        input({ status: "in_review" }),
      );
      const applicant = (await listRecords("applications", viewer)).rows.find(
        (row) => row._id.equals(application.insertedId),
      );
      expect(applicant?.status).toBe("in_review");
      expect(applicant).not.toHaveProperty("email");

      const secret = randomUUID() + randomUUID();
      for (let attempt = 0; attempt < 8; attempt++)
        expect(
          (await reservePasswordAttempt(owner.email, secret)).allowed,
        ).toBe(true);
      const rejected = await reservePasswordAttempt(
        owner.email.toUpperCase(),
        secret,
      );
      expect(rejected.allowed).toBe(false);
      await rejected.reset();
    } finally {
      for (const record of records)
        await database
          .collection(record.collection)
          .deleteOne({ _id: record.id });
      await database
        .collection("activityLogs")
        .deleteMany({ actorId: owner.id });
      await connection.disconnect();
    }
  },
  30000,
);
