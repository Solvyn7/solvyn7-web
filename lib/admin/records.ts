import "server-only";

import mongoose from "mongoose";
import type { ClientSession, Document, Filter, WithId } from "mongodb";
import { connectToDatabase } from "@/lib/db";
import { ActivityLog, Post, Product } from "@/models";
import type { Actor } from "./auth";
import { can } from "./permissions";
import { adminDatabase } from "./invitations";
import { caseBlocks, getModule, type ModuleName } from "./modules";
import { formatValue } from "./format";
import { isRecordId, validateEditor } from "./validation";

const pageSize = 30;
const publicProductStates = ["coming_soon", "early_access", "live"];
const exportDetails: Partial<Record<ModuleName, readonly string[]>> = {
  inquiries: [
    "topic",
    "company",
    "budgetRange",
    "timeline",
    "message",
    "sourcePage",
    "links",
    "notes",
    "consent",
  ],
  products: [
    "oneLiner",
    "description",
    "features",
    "audience",
    "productUrl",
    "earlyAccessUrl",
    "isPlaceholder",
  ],
  "case-studies": ["productId", "sections", "publishedAt"],
  journal: [
    "slug",
    "excerpt",
    "body",
    "authorId",
    "tags",
    "seo",
    "versions",
    "isPlaceholder",
  ],
  jobs: ["description"],
  applications: ["jobId", "links", "consent"],
  subscribers: ["consent"],
};

export class RecordInputError extends Error {}

export async function dashboardTransaction<T>(
  work: (session: ClientSession) => Promise<T>,
) {
  const connection = (await connectToDatabase()).connection;
  return connection
    .getClient()
    .withSession((session) => session.withTransaction(() => work(session)));
}

export async function auditChange(
  actor: Actor,
  action: string,
  entityType: string,
  entityId: mongoose.Types.ObjectId,
  summary: string,
  session?: ClientSession,
) {
  const now = new Date();
  await (await adminDatabase()).collection("activityLogs").insertOne(
    {
      actorId: actor.id,
      action,
      entityType,
      entityId,
      summary,
      at: now,
      createdAt: now,
      updatedAt: now,
    },
    { session },
  );
}

export function permitsRecord(
  actor: Actor,
  name: ModuleName,
  record: Document,
  edit = false,
) {
  const descriptor = getModule(name)!;
  if (
    !can(
      actor.role,
      edit ? (descriptor.write ?? descriptor.read) : descriptor.read,
    )
  )
    return false;
  if (edit && !descriptor.write) return false;
  if (name === "journal" && actor.role === "editor") {
    if (formatValue(record.authorId) !== actor.id) return false;
    if (edit && record.status !== "draft") return false;
  }
  if (
    name === "media" &&
    record.folder === "applications" &&
    !can(actor.role, "manageCareers")
  )
    return false;
  return true;
}

export function visibleColumns(name: ModuleName, actor: Actor) {
  const columns = getModule(name)!.columns;
  if (actor.role !== "viewer") return columns;
  if (name === "inquiries" || name === "applications") {
    return columns.filter(([key]) =>
      ["createdAt", "type", "status"].includes(key),
    );
  }
  return columns;
}

function baseFilter(name: ModuleName, actor: Actor): Filter<Document> {
  const filter: Filter<Document> = { deletedAt: { $exists: false } };
  if (name === "media" && !can(actor.role, "manageCareers"))
    filter.folder = { $ne: "applications" };
  if (name === "journal" && actor.role === "editor") {
    filter.authorId = isRecordId(actor.id)
      ? new mongoose.Types.ObjectId(actor.id)
      : actor.id;
  }
  return filter;
}

export async function listRecords(
  name: ModuleName,
  actor: Actor,
  options: { query?: string; state?: string; page?: number } = {},
) {
  const descriptor = getModule(name)!;
  if (!can(actor.role, descriptor.read))
    throw new RecordInputError("You can’t view this descriptor.");
  const filter = baseFilter(name, actor);
  const query = options.query?.trim().slice(0, 100);
  if (
    query &&
    descriptor.search &&
    !(actor.role === "viewer" && ["inquiries", "applications"].includes(name))
  ) {
    const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = descriptor.search.map((key) => ({ [key]: regex }));
  }
  if (options.state && descriptor.status?.includes(options.state))
    filter.status = options.state;
  const page = Math.min(10000, Math.max(1, options.page || 1));
  const columns = visibleColumns(name, actor);
  const projection = Object.fromEntries(
    columns.map(([key]) => [key === "consentAt" ? "consent.at" : key, 1]),
  );
  const collection = (await adminDatabase()).collection(descriptor.collection);
  const rows = await collection
    .find(filter, { projection })
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize + 1)
    .toArray();
  return {
    columns,
    rows: rows.slice(0, pageSize),
    page,
    hasMore: rows.length > pageSize,
  };
}

export function columnValue(record: Document, key: string) {
  return key === "consentAt" ? record.consent?.at : record[key];
}

export async function getRecord(name: ModuleName, actor: Actor, id: string) {
  if (!isRecordId(id)) return null;
  const descriptor = getModule(name)!;
  if (!can(actor.role, descriptor.read)) return null;
  const collection = (await adminDatabase()).collection(descriptor.collection);
  const record = await collection.findOne({
    ...baseFilter(name, actor),
    _id: new mongoose.Types.ObjectId(id),
  });
  return record && permitsRecord(actor, name, record) ? record : null;
}

function lines(value: unknown) {
  return typeof value === "string"
    ? value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 100)
    : [];
}

function placeholderConfirmation(form: FormData) {
  if (form.get("acknowledgePlaceholder") !== "on") {
    throw new RecordInputError(
      "Publishing flagged content requires checking the placeholder acknowledgment.",
    );
  }
}

export async function saveRecord(
  name: ModuleName,
  actor: Actor,
  id: string,
  form: FormData,
) {
  const descriptor = getModule(name)!;
  if (
    !descriptor.write ||
    !descriptor.fields ||
    !can(actor.role, descriptor.write)
  )
    throw new RecordInputError("You can’t edit this descriptor.");
  const creating = id === "new";
  if (creating ? !descriptor.create : !isRecordId(id))
    throw new RecordInputError("This record is unavailable.");

  let values: Document;
  try {
    values = validateEditor(descriptor.fields, form);
  } catch (error) {
    throw new RecordInputError(
      error instanceof Error ? error.message : "Check the entered values.",
    );
  }

  if (name === "products") await Product.init();
  if (name === "journal") await Post.init();
  await ActivityLog.init();
  const database = await adminDatabase();
  const collection = database.collection(descriptor.collection);
  const recordId = creating
    ? new mongoose.Types.ObjectId()
    : new mongoose.Types.ObjectId(id);

  return dashboardTransaction(async (session) => {
    const found = creating
      ? null
      : await collection.findOne(
          { ...baseFilter(name, actor), _id: recordId },
          { session },
        );
    if (!creating && (!found || !permitsRecord(actor, name, found, true)))
      throw new RecordInputError("This record can’t be edited.");
    const now = new Date();
    const updates: Document = { ...values, updatedAt: now };
    const modifiers: Document = { $set: updates };

    if (name === "inquiries") {
      delete updates.newNote;
      if (values.assigneeId) {
        if (!isRecordId(values.assigneeId))
          throw new RecordInputError("Choose a valid assignee.");
        const assignee = await database.collection("adminUsers").findOne(
          {
            _id: new mongoose.Types.ObjectId(values.assigneeId),
            banned: { $ne: true },
            studioRole: { $in: ["owner", "admin"] },
          },
          { session },
        );
        if (!assignee)
          throw new RecordInputError("Choose an active Owner or Admin.");
        updates.assigneeId = assignee._id;
      } else {
        delete updates.assigneeId;
        modifiers.$unset = { assigneeId: "" };
      }
      if (values.newNote)
        modifiers.$push = {
          notes: { authorId: actor.id, at: now, body: values.newNote },
        };
    }

    if (name === "products") {
      updates.features = lines(values.features);
      if (values.visible && !publicProductStates.includes(values.status))
        throw new RecordInputError(
          "Use Coming soon, Early access, or Live when publishing.",
        );
      if (values.visible && values.isPlaceholder) placeholderConfirmation(form);
    }

    if (name === "case-studies") {
      const product = await database
        .collection("products")
        .findOne(
          { slug: values.productSlug, deletedAt: { $exists: false } },
          { session },
        );
      if (!product)
        throw new RecordInputError("Choose an existing product slug.");
      updates.productId = product._id;
      updates.sections = caseBlocks.map(([key]) => ({
        key,
        body: values[key],
        isPlaceholder: values[key + "Placeholder"],
      }));
      for (const [key] of caseBlocks) {
        delete updates[key];
        delete updates[key + "Placeholder"];
      }
      if (
        values.published &&
        updates.sections.some(
          (section: { isPlaceholder: boolean }) => section.isPlaceholder,
        )
      )
        placeholderConfirmation(form);
      updates.publishedAt = values.published
        ? (found?.publishedAt ?? now)
        : null;
    }

    if (name === "journal") {
      if (!can(actor.role, "publishJournal") && values.status !== "draft")
        throw new RecordInputError(
          "Only an Owner or Admin can publish or schedule.",
        );
      if (
        values.status === "scheduled" &&
        (!(values.publishAt instanceof Date) || values.publishAt <= now)
      ) {
        throw new RecordInputError("Enter a future publication time in UTC.");
      }
      if (values.status !== "draft" && values.isPlaceholder)
        placeholderConfirmation(form);
      updates.publishAt =
        values.status === "published"
          ? found?.status === "published"
            ? (found.publishAt ?? now)
            : now
          : values.publishAt || null;
      updates.tags = lines(values.tags);
      if (values.coverAssetId) {
        if (!isRecordId(values.coverAssetId))
          throw new RecordInputError("Enter a valid Journal media ID.");
        const cover = await database.collection("mediaAssets").findOne(
          {
            _id: new mongoose.Types.ObjectId(values.coverAssetId),
            folder: "journal",
            deletedAt: { $exists: false },
            mimeType: { $in: ["image/png", "image/jpeg"] },
          },
          { session },
        );
        if (!cover)
          throw new RecordInputError(
            "Use an active image from the Journal media folder.",
          );
        updates.coverAssetId = cover._id;
      } else updates.coverAssetId = null;
      updates.seo = {
        title: values.seoTitle,
        description: values.seoDescription,
      };
      delete updates.seoTitle;
      delete updates.seoDescription;
      if (creating)
        updates.authorId = isRecordId(actor.id)
          ? new mongoose.Types.ObjectId(actor.id)
          : actor.id;
      else if (found) {
        const version = {
          title: found.title,
          excerpt: found.excerpt,
          body: found.body,
          status: found.status,
          seo: found.seo,
          at: now,
        };
        modifiers.$push = { versions: { $each: [version], $slice: -10 } };
      }
    }

    if (name === "media") {
      if (found?.folder === "applications") updates.folder = "applications";
      else if (values.folder === "applications") {
        throw new RecordInputError(
          "Use the application record to attach an applicant file.",
        );
      }
      updates.tags = lines(values.tags);
    }
    if (creating)
      await collection.insertOne(
        { _id: recordId, createdAt: now, ...updates },
        { session },
      );
    else await collection.updateOne({ _id: recordId }, modifiers, { session });
    await auditChange(
      actor,
      creating ? "create" : "update",
      descriptor.collection,
      recordId,
      creating ? "Created record." : "Updated record.",
      session,
    );
    return recordId.toHexString();
  });
}

export async function archiveRecord(
  name: ModuleName,
  actor: Actor,
  id: string,
) {
  const descriptor = getModule(name)!;
  if (
    !descriptor.archive ||
    !isRecordId(id) ||
    !descriptor.write ||
    !can(actor.role, descriptor.write)
  )
    throw new RecordInputError("You can’t archive this record.");
  const collection = (await adminDatabase()).collection(descriptor.collection);
  const recordId = new mongoose.Types.ObjectId(id);
  await dashboardTransaction(async (session) => {
    const record = await collection.findOne(
      { _id: recordId, deletedAt: { $exists: false } },
      { session },
    );
    if (!record || !permitsRecord(actor, name, record, true))
      throw new RecordInputError("This record can’t be archived.");
    const now = new Date();
    await collection.updateOne(
      { _id: recordId },
      { $set: { deletedAt: now, updatedAt: now } },
      { session },
    );
    await auditChange(
      actor,
      "archive",
      descriptor.collection,
      recordId,
      "Archived record.",
      session,
    );
  });
}

export async function exportRecords(name: ModuleName, actor: Actor) {
  const descriptor = getModule(name)!;
  if (
    !descriptor.export ||
    !can(actor.role, "exports") ||
    !can(actor.role, descriptor.read)
  )
    throw new RecordInputError("You can’t export this module.");
  const columns = [
    ["_id", "Record ID"] as const,
    ...visibleColumns(name, actor).filter(([key]) => key !== "consentAt"),
    ...(exportDetails[name] ?? []).map((key) => [key, key] as const),
  ];
  const collection = (await adminDatabase()).collection(descriptor.collection);
  const projection = Object.fromEntries(columns.map(([key]) => [key, 1]));
  return {
    columns,
    records: collection
      .find(baseFilter(name, actor), { projection })
      .sort({ _id: 1 }) as AsyncIterable<WithId<Document>>,
  };
}
