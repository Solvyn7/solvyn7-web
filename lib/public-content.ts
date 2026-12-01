import "server-only";
import { cache } from "react";
import productSeeds from "@/content/products.json";
import { Product } from "@/models";
import { connectToDatabase } from "./db";

export function isStaging() {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.NODE_ENV === "development"
  );
}

export const getPublicProducts = cache(async () => {
  const published = process.env.MONGODB_URI
    ? await (async () => {
        await connectToDatabase();
        return Product.find({
          deletedAt: { $exists: false },
          visible: true,
          status: { $in: ["coming_soon", "early_access", "live"] },
        })
          .sort({ order: 1, name: 1 })
          .lean();
      })()
    : productSeeds.map((product) => ({
        ...product,
        productUrl: undefined,
        earlyAccessUrl: undefined,
      }));

  return published
    .filter(({ slug }) => ["workup", "leanloop", "keelix"].includes(slug))
    .map(
      ({
        name,
        slug,
        oneLiner,
        description,
        status,
        isPlaceholder,
        features,
        productUrl,
        earlyAccessUrl,
      }) => ({
        name: slug === "workup" ? "Workup" : name,
        slug,
        status,
        oneLiner: isPlaceholder && !isStaging() ? undefined : oneLiner,
        description: isPlaceholder && !isStaging() ? undefined : description,
        features: isPlaceholder && !isStaging() ? [] : (features ?? []),
        draft: Boolean(isPlaceholder && isStaging()),
        productUrl: safeExternalUrl(productUrl),
        earlyAccessUrl: safeExternalUrl(earlyAccessUrl),
      }),
    );
});

function safeExternalUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}
