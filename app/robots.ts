import type { MetadataRoute } from "next";
import { absoluteSiteUrl, allowsIndexing, siteOrigin } from "@/lib/seo";
import { readSiteMode } from "@/lib/studio-settings";

export const revalidate = 60;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = siteOrigin();
  if (
    !origin ||
    !allowsIndexing(origin) ||
    (await readSiteMode()) === "coming_soon"
  ) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/coming-soon"] },
    sitemap: absoluteSiteUrl(origin, "/sitemap.xml"),
  };
}
