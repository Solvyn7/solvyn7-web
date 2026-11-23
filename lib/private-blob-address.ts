import "server-only";

export function privateDashboardBlob(value: unknown) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.hostname.endsWith(".blob.vercel-storage.com") &&
      url.pathname.startsWith("/solvyn7/dashboard/")
      ? url.href
      : null;
  } catch {
    return null;
  }
}
