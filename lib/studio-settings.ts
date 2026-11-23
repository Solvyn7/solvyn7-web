import "server-only";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";

export const settingsId = new mongoose.Types.ObjectId(
  "000000000000000000000001",
);
export const socialChannels = [
  "linkedin",
  "github",
  "x",
  "youtube",
  "discord",
] as const;
export type SiteMode = "live" | "coming_soon";

export type StudioSettings = {
  siteMode?: SiteMode;
  contactEmail?: string;
  socialUrls?: Partial<Record<(typeof socialChannels)[number], string>>;
  seoDefaults?: { title?: string; description?: string };
  analyticsId?: string;
  legalDates?: Partial<Record<"privacy" | "terms" | "cookies", string>>;
};

export async function readStudioSettings(): Promise<StudioSettings> {
  if (!process.env.MONGODB_URI) return {};
  const db = (await connectToDatabase()).connection.db;
  if (!db) throw new Error("Site settings database is unavailable.");
  const settings = await db.collection<StudioSettings>("settings").findOne(
    { _id: settingsId },
    {
      projection: {
        _id: 0,
        siteMode: 1,
        contactEmail: 1,
        socialUrls: 1,
        seoDefaults: 1,
        analyticsId: 1,
        legalDates: 1,
      },
    },
  );
  return settings ?? {};
}

export function deploymentSiteMode(): SiteMode | undefined {
  const mode = process.env.SITE_MODE;
  return mode === "coming_soon" || mode === "live" ? mode : undefined;
}

let modeCache: { mode: SiteMode; expiry: number } | undefined;

export async function readSiteMode(): Promise<SiteMode> {
  const override = deploymentSiteMode();
  if (override) return override;
  if (modeCache && modeCache.expiry > Date.now()) return modeCache.mode;
  try {
    const mode =
      (await readStudioSettings()).siteMode === "coming_soon"
        ? "coming_soon"
        : "live";
    modeCache = { mode, expiry: Date.now() + 15_000 };
    return mode;
  } catch {
    return modeCache?.mode ?? "coming_soon";
  }
}

export function invalidateSiteMode() {
  modeCache = undefined;
}
