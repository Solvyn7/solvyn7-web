import { NextRequest } from "next/server";
import { afterEach, expect, it, vi } from "vitest";
import { proxy } from "../../proxy";

afterEach(() => vi.unstubAllEnvs());
vi.mock("server-only", () => ({}));

it("redirects the public site to the holding page in Coming Soon mode", async () => {
  vi.stubEnv("SITE_MODE", "coming_soon");
  const response = await proxy(
    new NextRequest("https://studio.example/products?ref=example"),
  );
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe(
    "https://studio.example/coming-soon",
  );
});

it("lets public content through in live mode", async () => {
  vi.stubEnv("SITE_MODE", "live");
  const response = await proxy(new NextRequest("https://studio.example/"));
  expect(response.headers.get("x-middleware-next")).toBe("1");
});
