"use server";

import { revalidatePath } from "next/cache";
import { getModule, type ModuleName } from "@/lib/admin/modules";
import { requireActor } from "@/lib/admin/auth";
import {
  archiveRecord,
  RecordInputError,
  saveRecord,
} from "@/lib/admin/records";

type MutationResult = {
  message?: string;
  success?: boolean;
  recordId?: string;
};

export async function updateAdminRecord(
  name: ModuleName,
  id: string,
  _previous: MutationResult,
  form: FormData,
): Promise<MutationResult> {
  const descriptor = getModule(name);
  if (!descriptor?.write) return { message: "This module is unavailable." };
  const actor = await requireActor(descriptor.write);
  try {
    const recordId = await saveRecord(name, actor, id, form);
    revalidatePath("/", "layout");
    return { success: true, recordId, message: "Changes saved." };
  } catch (error) {
    if (error instanceof RecordInputError) return { message: error.message };
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    )
      return { message: "Another record already uses that value." };
    return {
      message:
        "Couldn’t save this record. Check the dashboard database and try again.",
    };
  }
}

export async function archiveAdminRecord(
  name: ModuleName,
  id: string,
  _previous: MutationResult,
  form: FormData,
): Promise<MutationResult> {
  const descriptor = getModule(name);
  if (!descriptor?.write) return { message: "This module is unavailable." };
  const actor = await requireActor(descriptor.write);
  if (form.get("confirmArchive") !== "on")
    return { message: "Confirm that you want to archive the record." };
  try {
    await archiveRecord(name, actor, id);
    revalidatePath("/", "layout");
    return { success: true, message: "Record archived." };
  } catch (error) {
    return {
      message:
        error instanceof RecordInputError
          ? error.message
          : "Couldn’t archive this record.",
    };
  }
}
