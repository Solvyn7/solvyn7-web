import "server-only";
import { cache } from "react";
import { connectToDatabase } from "./db";
import { isStaging } from "./public-content";

async function db() {
  if (!process.env.MONGODB_URI) return undefined;
  return (await connectToDatabase()).connection.db;
}

export function publishedPostFilter() {
  return {
    deletedAt: { $exists: false },
    isPlaceholder: { $ne: true },
    $or: [
      { status: "published" },
      { status: "scheduled", publishAt: { $lte: new Date() } },
    ],
  };
}

export type PublicPost = {
  slug: string;
  title: string;
  excerpt?: string;
  body: string;
  category?: string;
  coverAssetId?: import("mongodb").ObjectId;
  publishAt?: Date;
  seo?: { title?: string; description?: string };
};

export const readPublicPosts = cache(async () => {
  const database = await db();
  if (!database) return [];
  return database
    .collection<PublicPost>("posts")
    .find(publishedPostFilter())
    .sort({ publishAt: -1, createdAt: -1 })
    .limit(50)
    .toArray();
});

export const readPublicPost = cache(async (slug: string) => {
  const database = await db();
  if (!database) return null;
  return database
    .collection<PublicPost>("posts")
    .findOne({ ...publishedPostFilter(), slug });
});

export async function readPublicPostCover(post: PublicPost) {
  if (!post.coverAssetId || !process.env.BLOB_READ_WRITE_TOKEN) return null;
  const database = await db();
  if (!database) return null;
  const image = await database
    .collection<{ alt: string }>("mediaAssets")
    .findOne({
      _id: post.coverAssetId,
      folder: "journal",
      deletedAt: { $exists: false },
      mimeType: { $in: ["image/png", "image/jpeg"] },
    });
  return image
    ? { url: `/media/${image._id.toHexString()}`, alt: image.alt }
    : null;
}

export const readCaseStudy = cache(async (slug: string) => {
  const database = await db();
  if (!database) return null;
  const product = await database
    .collection("products")
    .findOne({ slug, visible: true, deletedAt: { $exists: false } });
  if (!product) return null;
  const study = await database.collection("caseStudies").findOne({
    productId: product._id,
    published: true,
    deletedAt: { $exists: false },
  });
  if (!study || !Array.isArray(study.sections)) return null;
  const sections = study.sections.filter(
    (entry: { body?: unknown; isPlaceholder?: boolean }) =>
      typeof entry.body === "string" &&
      entry.body.trim() &&
      (!entry.isPlaceholder || isStaging()),
  ) as { key: string; body: string; isPlaceholder?: boolean }[];
  return sections.length ? { sections } : null;
});

export async function readOpenJobs() {
  const database = await db();
  if (!database) return [];
  return database
    .collection<{
      title: string;
      type: string;
      location: string;
      description: string;
    }>("jobs")
    .find({ status: "open", deletedAt: { $exists: false } })
    .sort({ createdAt: -1 })
    .limit(30)
    .toArray();
}
