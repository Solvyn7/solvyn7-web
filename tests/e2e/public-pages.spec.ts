import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("primary public pages render", async ({ page, request }) => {
  const pages = {
    "/products": "Products",
    "/products/workup": "Workup",
    "/products/keelix": "Keelix",
    "/products/leanloop": "LeanLoop",
    "/pricing": "Pricing",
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

test("the redesigned pages reflow at the five target widths", async ({
  page,
}) => {
  test.setTimeout(180_000);
  for (const width of [360, 768, 1024, 1280, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "/",
      "/about",
      "/services",
      "/process",
      "/pricing",
      "/products",
      "/contact",
    ]) {
      await page.goto(path);
      expect(
        await page.locator("html").evaluate((root) => root.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
});

test("public page states have no critical or serious axe findings", async ({
  page,
}) => {
  test.setTimeout(180_000);
  for (const path of [
    "/",
    "/contact",
    "/about",
    "/services",
    "/process",
    "/pricing",
    "/products",
    "/products/workup",
    "/start",
    "/journal",
    "/press",
    "/careers",
    "/privacy",
    "/terms",
    "/cookies",
    "/coming-soon",
    "/newsletter/confirm",
  ]) {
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
    await page
      .getByRole("button", {
        name: path === "/contact" ? "Send message" : "Submit",
      })
      .click();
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

test("service and product calls to action reach the appropriate forms", async ({
  page,
}) => {
  await page.goto("/services#payments-and-subscriptions");
  const pricing = page.getByRole("link", { name: "Compare packages" });
  await expect(pricing).toHaveAttribute("href", "/pricing");
  const service = page.getByRole("link", {
    name: /Payments and subscriptions/,
  });
  await service.click();
  await expect(page.getByLabel("Service", { exact: true })).toHaveValue(
    "Payments and subscriptions",
  );

  await page.goto("/products");
  await page.getByRole("link", { name: "Book an intro call" }).click();
  await expect(page).toHaveURL(/\/contact#book-a-call$/);
  await expect(
    page.getByRole("heading", { name: "Find a time to talk" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Send a message" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("list", { name: "SOLVYN7 social profiles" })
      .getByRole("link"),
  ).not.toHaveCount(0);
});

test("remaining public pages reflow and expose the expected content and actions", async ({
  page,
  request,
}) => {
  test.setTimeout(90_000);
  const routes = {
    "/careers": "Careers",
    "/press": "Press and media",
    "/journal": "Journal",
    "/start": "Start a project",
    "/privacy": "Privacy policy",
    "/terms": "Terms and conditions",
    "/cookies": "Cookie policy",
    "/newsletter/confirm": "Confirm your subscription",
    "/newsletter/unsubscribe": "Unsubscribe from the newsletter",
    "/coming-soon": "Coming soon",
    "/products/workup": "Workup",
    "/products/leanloop": "LeanLoop",
    "/products/keelix": "Keelix",
  };

  await page.setViewportSize({ width: 360, height: 800 });
  for (const [path, heading] of Object.entries(routes)) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
    expect(
      await page.locator("html").evaluate((root) => root.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }

  await page.goto("/press");
  for (const link of await page
    .getByRole("link", { name: /Download .* wordmark PNG/ })
    .all()) {
    const url = await link.getAttribute("href");
    expect(url).toBeTruthy();
    const image = await request.get(url!);
    expect(image.ok()).toBe(true);
    expect(image.headers()["content-type"]).toBe("image/png");
  }
  await page.goto("/privacy");
  const contents = page.getByRole("navigation", { name: "On this page" });
  await contents.getByRole("link", { name: "What we use it for" }).click();
  await expect(page).toHaveURL(/#section-2$/);
  await expect(
    page
      .getByRole("navigation", { name: "Related policies" })
      .getByRole("link"),
  ).toHaveCount(2);

  await page.goto("/newsletter/confirm");
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "This link is invalid or has expired.",
  );
  await expect(
    page.getByRole("button", { name: "Confirm subscription" }),
  ).toHaveCount(0);
});
