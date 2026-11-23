import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("primary public pages render and unpublished pricing stays inaccessible", async ({
  page,
  request,
}) => {
  const pages = {
    "/products": "Products",
    "/products/workup": "Workup",
    "/products/keelix": "Keelix",
    "/products/leanloop": "LeanLoop",
    "/services": "Software development services",
    "/process": "How we work",
    "/about": "About SOLVYN7",
    "/journal": "Journal",
    "/contact": "Contact",
    "/start": "Start a project",
    "/careers": "Careers",
    "/press": "Press and media",
  };
  test.setTimeout(90_000);
  for (const [path, heading] of Object.entries(pages)) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: heading, level: 1, exact: true }),
    ).toBeVisible();
    if (path.startsWith("/products/")) {
      await expect(
        page.getByText("Coming soon", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /early access/i }),
      ).toHaveCount(0);
    }
  }
  const pricing = await request.get("/pricing");
  expect(pricing.status()).toBe(404);
  expect((await request.get("/this-page-does-not-exist")).status()).toBe(404);
  await page.goto("/this-page-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "This page took a wrong turn." }),
  ).toBeVisible();
  await page.goto("/coming-soon");
  await expect(
    page.getByRole("heading", { name: "Coming soon" }),
  ).toBeVisible();
});

test("homepage and contact reflow at the five target widths", async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const width of [360, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/contact"]) {
      await page.goto(path);
      expect(
        await page.locator("html").evaluate((root) => root.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
});

test("initial home and contact states have no critical or serious axe findings", async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const path of ["/", "/contact"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.filter(
        ({ impact }) => impact === "critical" || impact === "serious",
      ),
    ).toEqual([]);
  }
});

for (const path of ["/start", "/contact"]) {
  test(`${path} submits a validated request through the production form`, async ({
    page,
  }) => {
    await page.goto(path);
    await page.getByLabel("Name", { exact: true }).fill("Phase 1B Test");
    await page.getByLabel("Email", { exact: true }).fill("phaseb@example.test");
    if (path === "/start") {
      await page
        .getByLabel("Service", { exact: true })
        .selectOption("Web development");
      await page
        .getByLabel("Project description")
        .fill("We need a new website for a small team.");
    } else {
      await page.getByLabel("Topic", { exact: true }).selectOption("General");
      await page
        .getByLabel("Message", { exact: true })
        .fill("I have a question about your studio.");
    }
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Submit" }).click();
    if (process.env.MONGODB_URI && process.env.FORM_RATE_LIMIT_SECRET) {
      await expect(page.getByRole("status")).toContainText(
        "We received your submission.",
      );
    } else {
      await expect(
        page
          .getByRole("alert")
          .filter({ hasText: "We couldn’t save your submission." }),
      ).toBeVisible();
    }
  });
}

test("analytics remains absent after rejecting optional collection", async ({
  page,
}) => {
  test.skip(
    process.env.ENABLE_WEB_ANALYTICS !== "1",
    "Analytics wrapper is disabled in this build.",
  );
  await page.goto("/");
  const scripts = page.locator('script[src*="insights"]');
  await expect(scripts).toHaveCount(0);
  await page.getByRole("button", { name: "Reject analytics" }).click();
  await expect(
    page.getByRole("button", { name: "Analytics preferences" }),
  ).toBeVisible();
  await expect(scripts).toHaveCount(0);
});
