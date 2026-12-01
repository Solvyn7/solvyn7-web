import { afterEach, expect, it, vi } from "vitest";
import robots from "../../app/robots";
import sitemap from "../../app/sitemap";
import {
  createPageMetadata,
  parseSiteOrigin,
  serializeJsonLd,
} from "../../lib/seo";

afterEach(() => vi.unstubAllEnvs());
vi.mock("server-only", () => ({}));

const page = {
  path: "/",
  title: "Studio",
  description: "Independent product studio.",
} as const;

it("uses the configured origin and lists only selected indexable public pages", async () => {
  vi.stubEnv("SITE_URL", "https://studio.example");
  vi.stubEnv("VERCEL_ENV", "production");

  const metadata = createPageMetadata(page);
  expect(metadata.alternates?.canonical).toBe("https://studio.example/");
  expect(metadata.openGraph?.images).toMatchObject([
    { url: "https://studio.example/social-image" },
  ]);
  vi.stubEnv("MONGODB_URI", "");
  const urls = (await sitemap()).map(({ url }) => url);
  expect(urls).toContain("https://studio.example/");
  expect(urls).toContain("https://studio.example/products");
  expect(urls).toContain("https://studio.example/products/workup");
  expect(urls).toContain("https://studio.example/products/workup/case-study");
  expect(urls).not.toContain("https://studio.example/pricing");
  expect(await robots()).toMatchObject({
    sitemap: "https://studio.example/sitemap.xml",
  });
  expect(createPageMetadata({ ...page, index: false }).robots).toEqual({
    index: false,
    follow: false,
  });
});

it("suppresses indexing for previews and omits canonical metadata without a configured origin", async () => {
  vi.stubEnv("SITE_URL", "https://studio.example");
  vi.stubEnv("VERCEL_ENV", "preview");
  expect(await robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  expect(await sitemap()).toEqual([]);
  expect(createPageMetadata(page).robots).toEqual({
    index: false,
    follow: false,
  });

  vi.stubEnv("SITE_URL", "");
  expect(createPageMetadata(page).alternates).toBeUndefined();
  expect(createPageMetadata(page).openGraph?.images).toBeUndefined();
});

it("rejects non-origin configuration and safely serializes structured data", () => {
  expect(() => parseSiteOrigin("https://studio.example/path")).toThrow(
    "SITE_URL",
  );
  expect(() => parseSiteOrigin("ftp://studio.example")).toThrow("SITE_URL");
  const payload = { name: "</script><script>alert(1)</script>" };
  const json = serializeJsonLd(payload);
  expect(json).not.toContain("<");
  expect(JSON.parse(json)).toEqual(payload);
});
