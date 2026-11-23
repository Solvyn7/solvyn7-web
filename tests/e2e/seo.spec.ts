import { expect, test } from "@playwright/test";

test("the home page and SEO endpoints expose the expected metadata", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Product Studio.*SOLVYN7/);
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
    "content",
    "SOLVYN7",
  );
  const graph = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      "",
  );
  expect(graph["@graph"]?.[0]?.name ?? graph.name).toBe("SOLVYN7");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toMatch(/\/(pricing|admin|coming-soon)</);
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("User-Agent: *");

  const image = await request.get("/social-image");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toBe("image/png");
  const png = await image.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);

  const iconPath = await page
    .locator('link[rel="icon"]')
    .first()
    .getAttribute("href");
  expect(iconPath).toBeTruthy();
  const icon = await request.get(iconPath!);
  expect(icon.ok()).toBe(true);
  expect(icon.headers()["content-type"]).toBe("image/jpeg");
});
