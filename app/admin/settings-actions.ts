"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireActor } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { auditChange, dashboardTransaction } from "@/lib/admin/records";
import {
  invalidateSiteMode,
  settingsId,
  socialChannels,
} from "@/lib/studio-settings";
import { ActivityLog, Settings } from "@/models";

const legal = ["privacy", "terms", "cookies"] as const;
const optionalHttps = z.union([z.literal(""), z.url({ protocol: /^https$/ })]);

export async function saveSettings(
  _previous: { message?: string; success?: boolean },
  form: FormData,
): Promise<{ message?: string; success?: boolean }> {
  const actor = await requireActor("settings");
  const optional = (key: string) => String(form.get(key) ?? "").trim();
  const parsed = z
    .object({
      siteMode: z.enum(["live", "coming_soon"]),
      contactEmail: z.union([z.literal(""), z.email()]),
      title: z.string().max(100),
      description: z.string().max(320),
      analyticsId: z.string().max(120),
      socialUrls: z.record(z.enum(socialChannels), optionalHttps),
      legalDates: z.record(
        z.enum(legal),
        z.union([z.literal(""), z.iso.date()]),
      ),
    })
    .safeParse({
      siteMode: form.get("siteMode"),
      contactEmail: optional("contactEmail"),
      title: optional("seoTitle"),
      description: optional("seoDescription"),
      analyticsId: optional("analyticsId"),
      socialUrls: Object.fromEntries(
        socialChannels.map((key) => [key, optional(key)]),
      ),
      legalDates: Object.fromEntries(
        legal.map((key) => [key, optional(key + "Date")]),
      ),
    });
  if (!parsed.success)
    return {
      message: "Check the site mode, email, HTTPS URLs, or legal dates.",
    };

  try {
    await Promise.all([Settings.init(), ActivityLog.init()]);
    const database = await adminDatabase();
    await dashboardTransaction(async (session) => {
      const now = new Date();
      const { title, description, ...settings } = parsed.data;
      await database.collection("settings").updateOne(
        { _id: settingsId },
        {
          $set: {
            ...settings,
            seoDefaults: { title, description },
            updatedAt: now,
          },
          $setOnInsert: { createdAt: now },
        },
        { upsert: true, session },
      );
      await auditChange(
        actor,
        "update",
        "settings",
        settingsId,
        "Updated studio settings.",
        session,
      );
    });
    invalidateSiteMode();
    revalidatePath("/", "layout");
    return { success: true, message: "Settings saved." };
  } catch {
    return { message: "Couldn’t save settings. Check the dashboard database." };
  }
}
