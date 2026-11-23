import type { MetadataRoute } from "next";
import { absoluteSiteUrl, allowsIndexing, siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  if (!origin || !allowsIndexing(origin)) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/coming-soon"] },
    sitemap: absoluteSiteUrl(origin, "/sitemap.xml"),
  };
}
