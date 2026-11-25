import { publicPageAvailability } from "@/lib/public-page-availability";
import type { MetadataRoute } from "next";
import { getPublicProducts } from "@/lib/public-content";
import { readPublicPosts } from "@/lib/studio-content";
import { readSiteMode } from "@/lib/studio-settings";
import {
  absoluteSiteUrl,
  allowsIndexing,
  siteOrigin,
  type SitePath,
} from "@/lib/seo";

const publicPaths: readonly SitePath[] = [
  "/",
  "/about",
  "/services",
  "/process",
  "/start",
  "/contact",
  "/products",
  "/press",
];

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteOrigin();
  if (
    !origin ||
    !allowsIndexing(origin) ||
    (await readSiteMode()) === "coming_soon"
  )
    return [];

  const products = publicPageAvailability.productDetails
    ? (await getPublicProducts()).filter((product) => product.oneLiner && !product.draft)
    : [];
  const posts = await readPublicPosts();
  const paths: SitePath[] = [
    ...publicPaths,
    ...products.map(({ slug }): SitePath => `/products/${slug}`),
    ...(posts.length
      ? [
          "/journal" as const,
          ...posts.map(({ slug }): SitePath => `/journal/${slug}`),
        ]
      : []),
  ];
  return paths.map((path) => ({ url: absoluteSiteUrl(origin, path) }));
}
