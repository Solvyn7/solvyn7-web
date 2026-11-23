"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { requireActor } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { auditChange, dashboardTransaction } from "@/lib/admin/records";
import { contactProvider, syncContact } from "@/lib/admin/resend-contacts";
import { isRecordId } from "@/lib/admin/validation";
import { ActivityLog } from "@/models";

export async function syncSubscriber(
  id: string,
  _previous: { message?: string; success?: boolean },
): Promise<{ message?: string; success?: boolean }> {
  void _previous;
  const actor = await requireActor("subscribers");
  if (!isRecordId(id)) return { message: "This subscriber is unavailable." };
  if (!contactProvider())
    return { message: "Resend contact sync is not configured." };
  const database = await adminDatabase();
  const key = new mongoose.Types.ObjectId(id);
  const records = database.collection("subscribers");
  const subscriber = await records.findOne({
    _id: key,
    status: { $in: ["active", "unsubscribed"] },
  });
  if (!subscriber || typeof subscriber.email !== "string")
    return { message: "Only confirmed or unsubscribed contacts can sync." };

  try {
    const result = await syncContact(
      subscriber.email,
      subscriber.status === "active" ? "active" : "unsubscribed",
    );
    await ActivityLog.init();
    await dashboardTransaction(async (session) => {
      const now = new Date();
      await records.updateOne(
        { _id: key, status: subscriber.status },
        {
          $set: {
            ...(result.providerId ? { providerId: result.providerId } : {}),
            ...(result.unsubscribed ? { status: "unsubscribed" } : {}),
            lastSyncedAt: now,
            updatedAt: now,
          },
        },
        { session },
      );
      await auditChange(
        actor,
        "sync",
        "subscribers",
        key,
        "Synchronized newsletter contact status.",
        session,
      );
    });
    revalidatePath("/admin/subscribers");
    return { success: true, message: "Contact synced." };
  } catch {
    return { message: "Couldn’t sync with Resend. Try again later." };
  }
}
