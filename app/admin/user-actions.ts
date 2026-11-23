"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireActor } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { auditChange, dashboardTransaction } from "@/lib/admin/records";
import { isRecordId } from "@/lib/admin/validation";
import { ActivityLog } from "@/models";

export async function updateUserAccess(
  id: string,
  _previous: { message?: string; success?: boolean },
  form: FormData,
): Promise<{ message?: string; success?: boolean }> {
  const actor = await requireActor("users");
  const values = z
    .object({
      role: z.enum(["admin", "editor", "viewer"]),
      access: z.enum(["active", "suspended"]),
    })
    .safeParse({ role: form.get("role"), access: form.get("access") });
  if (!isRecordId(id) || !values.success || id === actor.id)
    return { message: "Choose a valid user and role." };
  try {
    const database = await adminDatabase();
    await ActivityLog.init();
    const userId = new mongoose.Types.ObjectId(id);
    await dashboardTransaction(async (session) => {
      const result = await database.collection("adminUsers").updateOne(
        { _id: userId, studioRole: { $in: ["admin", "editor", "viewer"] } },
        {
          $set: {
            studioRole: values.data.role,
            banned: values.data.access === "suspended",
            updatedAt: new Date(),
          },
        },
        { session },
      );
      if (!result.matchedCount) throw new Error("This user cannot be changed.");
      await database
        .collection("adminSessions")
        .deleteMany({ userId }, { session });
      await auditChange(
        actor,
        "access",
        "adminUsers",
        userId,
        "Changed role or access and revoked sessions.",
        session,
      );
    });
    revalidatePath("/admin/users");
    return {
      success: true,
      message: "Access updated. Existing sessions were revoked.",
    };
  } catch {
    return { message: "Couldn’t update this account." };
  }
}
