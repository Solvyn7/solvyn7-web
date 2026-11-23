import type { Metadata } from "next";

export const siteName = "SOLVYN7";
export const studioDescription =
  "SOLVYN7 is an independent product studio. We build and operate our own software and help other teams ship theirs through fixed-price projects.";

export type SitePath = `/${string}`;

export function parseSiteOrigin(value: string | undefined): URL | undefined {
  if (!value?.trim()) return undefined;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("SITE_URL must be an absolute HTTP or HTTPS origin.");
  }

  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an absolute HTTP or HTTPS origin without credentials, a path, a query, or a fragment.",
    );
  }
  return url;
}

export function siteOrigin() {
  return parseSiteOrigin(process.env.SITE_URL);
}

export function allowsIndexing(
  origin: URL | undefined,
  environment = process.env.VERCEL_ENV,
) {
  return Boolean(
    origin &&
    process.env.SITE_MODE !== "coming_soon" &&
    (!environment || environment === "production"),
  );
}

export function absoluteSiteUrl(origin: URL, pathname: SitePath) {
  const url = new URL(origin);
  url.pathname = pathname;
  return url.href;
}

type PageMetadata = {
  title: string;
  description: string;
  path: SitePath;
  image?: { path: SitePath; alt: string; width: number; height: number };
  index?: boolean;
};

const defaultImage = {
  path: "/social-image",
  alt: "SOLVYN7 product studio",
  width: 1200,
  height: 630,
} satisfies NonNullable<PageMetadata["image"]>;

export function createPageMetadata({
  title,
  description,
  path,
  image = defaultImage,
  index = true,
}: PageMetadata): Metadata {
  const origin = siteOrigin();
  const canonical = origin && absoluteSiteUrl(origin, path);
  const images = origin && [
    {
      url: absoluteSiteUrl(origin, image.path),
      alt: image.alt,
      width: image.width,
      height: image.height,
    },
  ];
  const indexable = index && allowsIndexing(origin);

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: indexable ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: canonical,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}

export function studioStructuredData(origin: URL | undefined) {
  const organization = {
    "@type": "Organization",
    name: siteName,
    description: studioDescription,
  };

  if (!origin) return { "@context": "https://schema.org", ...organization };

  const url = origin.href;
  const organizationId = `${url}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...organization, "@id": organizationId, url },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: siteName,
        url,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
