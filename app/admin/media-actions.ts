"use server";

import { del, put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireActor } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { auditChange, dashboardTransaction } from "@/lib/admin/records";
import { inspectUpload } from "@/lib/admin/uploads";
import { isRecordId } from "@/lib/admin/validation";
import { ActivityLog, MediaAsset } from "@/models";

type UploadState = { success?: boolean; message?: string };

export async function uploadAdminMedia(
  applicationId: string | null,
  _previous: UploadState,
  form: FormData,
): Promise<UploadState> {
  const actor = await requireActor(
    applicationId ? "manageCareers" : "manageMedia",
  );
  if (!process.env.BLOB_READ_WRITE_TOKEN)
    return { message: "Private media storage is not configured." };
  if (applicationId && !isRecordId(applicationId))
    return { message: "This application is unavailable." };
  const fields = z
    .object({
      alt: z.string().trim().min(1).max(250),
      folder: z.enum([
        "logos",
        "product",
        "journal",
        "press",
        "brand",
        "applications",
      ]),
    })
    .safeParse({
      alt: applicationId ? "Application attachment" : form.get("alt"),
      folder: applicationId ? "applications" : form.get("folder"),
    });
  const file = form.get("file");
  if (
    !fields.success ||
    !(file instanceof File) ||
    (!applicationId && fields.data.folder === "applications")
  )
    return { message: "Choose a file, folder, and accessible description." };
  let metadata;
  try {
    metadata = await inspectUpload(file, Boolean(applicationId));
  } catch (error) {
    return {
      message:
        error instanceof Error ? error.message : "This file is unavailable.",
    };
  }

  let blobUrl: string | undefined;
  try {
    const database = await adminDatabase();
    const application = applicationId
      ? new mongoose.Types.ObjectId(applicationId)
      : null;
    if (
      application &&
      !(await database
        .collection("applications")
        .findOne({ _id: application, deletedAt: { $exists: false } }))
    )
      return { message: "This application is unavailable." };
    await Promise.all([MediaAsset.init(), ActivityLog.init()]);
    const blob = await put(
      `solvyn7/dashboard/${randomUUID()}.${metadata.extension}`,
      file,
      { access: "private", contentType: metadata.type },
    );
    blobUrl = blob.url;
    const assetId = new mongoose.Types.ObjectId();
    await dashboardTransaction(async (session) => {
      const now = new Date();
      await database.collection("mediaAssets").insertOne(
        {
          _id: assetId,
          filename: metadata.name,
          alt: fields.data.alt,
          folder: fields.data.folder,
          mimeType: metadata.type,
          size: metadata.size,
          url: blob.url,
          uploadedBy: actor.id,
          createdAt: now,
          updatedAt: now,
        },
        { session },
      );
      if (application) {
        const change = await database
          .collection("applications")
          .updateOne(
            { _id: application, deletedAt: { $exists: false } },
            { $set: { fileAssetId: assetId, updatedAt: now } },
            { session },
          );
        if (!change.matchedCount) throw new Error("Application unavailable.");
      }
      await auditChange(
        actor,
        "upload",
        application ? "applications" : "mediaAssets",
        application ?? assetId,
        "Stored a private attachment.",
        session,
      );
    });
    revalidatePath("/admin", "layout");
    return { success: true, message: "File uploaded." };
  } catch {
    if (blobUrl) await del(blobUrl).catch(() => undefined);
    return {
      message:
        "Couldn’t save the file. Check private storage and the dashboard database.",
    };
  }
}
