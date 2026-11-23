import type { NextConfig } from "next";

const adminHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  },
  { key: "Cache-Control", value: "private, no-store" },
];

const config: NextConfig = {
  async headers() {
    return ["/admin/:path*", "/api/admin/:path*", "/api/admin-auth/:path*"].map(
      (source) => ({
        source,
        headers: adminHeaders,
      }),
    );
  },
};
export default config;
