import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("primary public pages render", async ({ page, request }) => {
  const pages = {
    "/products": "Products",
    "/products/workup": "Workup",
    "/products/workup/case-study": "Workup case study",
    "/pricing": "Pricing",
    "/services": "Software development services",
    "/process": "How we work",
    "/about": "About SOLVYN7",
    "/journal": "Journal",
    "/contact": "Contact",
    "/start": "Start a project",
    "/press": "Press and media",
  };
  test.setTimeout(90_000);
  for (const [path, heading] of Object.entries(pages)) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: heading, level: 1, exact: true }),
    ).toBeVisible();
  }
  for (const path of [
    "/careers",
    "/journal/studio-preview",
    "/products/keelix",
    "/products/leanloop",
    "/products/keelix/case-study",
    "/products/leanloop/case-study",
  ]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  await page.goto("/products");
  const content = page.getByRole("main");
  await expect(content.getByRole("heading", { name: "Workup", exact: true })).toBeVisible();
  await expect(content.getByRole("link", { name: "Read the case study" })).toHaveAttribute("href", "/products/workup/case-study");
  await expect(content.getByText("Launch preview", { exact: true })).toBeVisible();
  const leanloop = content.locator("#leanloop");
  await expect(leanloop.getByRole("heading", { name: "LeanLoop" })).toBeVisible();
  await expect(leanloop.getByText("Coming soon")).toBeVisible();
  await expect(leanloop.getByRole("img", { name: "LeanLoop interface preview" })).toBeVisible();
  const keelix = content.locator("#keelix");
  await expect(keelix.getByRole("heading", { name: "Keelix" })).toBeVisible();
  await expect(keelix.getByText("Coming soon")).toBeVisible();
  await expect(keelix.getByRole("img", { name: "Keelix interface preview" })).toBeVisible();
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

test("the journal filters published entries and links between detail pages", async ({ page }) => {
  await page.goto("/journal");
  const blog = page.getByRole("heading", { name: "Why We Built SOLVYN7" });
  const article = page.getByRole("heading", { name: "How To Scope a First Software Release" });
  const filters = page.getByRole("navigation", { name: "Journal filters" });
  const topics = filters.getByRole("group", { name: "Topic", exact: true });
  await expect(topics.getByRole("link")).toHaveText(["All topics", "Product Development", "Studio Notes", "Workup"]);

  await expect(blog).toBeVisible();
  await expect(article).toBeVisible();
  const search = page.getByRole("searchbox", { name: "Search the journal" });
  await search.fill("accountable");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(blog).toBeVisible();
  await expect(article).toHaveCount(0);
  await page.getByRole("link", { name: "Clear filters" }).click();
  await filters.getByRole("link", { name: "Blogs" }).click();
  await expect(blog).toBeVisible();
  await expect(article).toHaveCount(0);
  await topics.getByRole("link", { name: "Product Development" }).click();
  await expect(page.getByText("No journal entries match these filters.")).toBeVisible();
  await page.getByRole("link", { name: "Clear filters" }).click();
  await page.getByRole("link", { name: /Why We Built SOLVYN7/ }).click();

  await expect(blog).toBeVisible();
  await expect(page.getByText("Published November 25, 2026")).toBeVisible();
  await expect(page.getByText("10 min read", { exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Summarize with AI" }).getByRole("link")).toHaveCount(5);
  await expect(page.getByRole("button", { name: "Share this post" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Send feedback" })).toBeVisible();
  const sidebar = page.getByRole("navigation", { name: "Journal articles and blogs" });
  await expect(sidebar.getByRole("link", { name: "Why We Built SOLVYN7" })).toHaveAttribute("aria-current", "page");
  await sidebar.getByRole("link", { name: "How To Scope a First Software Release" }).click();
  await expect(article).toBeVisible();
  await expect(page.getByText("10 min read", { exact: true })).toBeVisible();
  await page.setViewportSize({ width: 360, height: 800 });
  expect(await page.locator("html").evaluate((root) => root.scrollWidth)).toBe(360);
});

test("the newsletter ends the main content on related public pages", async ({ page }) => {
  for (const path of [
    "/", "/about", "/services", "/process", "/pricing", "/products", "/press",
    "/journal", "/journal/why-we-built-solvyn7", "/start", "/contact",
  ]) {
    await page.goto(path);
    const newsletter = page.getByRole("region", { name: "Studio Newsletter" });
    await expect(newsletter).toBeVisible();
    await expect(page.getByRole("main").locator(":scope > :last-child #newsletter")).toHaveCount(1);
  }
  await page.goto("/newsletter/confirm");
  await expect(page.getByRole("region", { name: "Studio Newsletter" })).toHaveCount(0);
});

test("the About page uses the homepage sections before its two cards", async ({ page }) => {
  await page.goto("/");
  const homepageCards = await page.getByRole("region", { name: "Our process" }).getByRole("heading", { level: 3 }).allTextContents();

  await page.goto("/about");
  const main = page.getByRole("main");
  const process = main.getByRole("region", { name: "Our process" });
  await expect(process.getByRole("heading", { level: 3 })).toHaveText(homepageCards);
  await expect(main.getByRole("heading", { name: "A studio that builds its own products" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Products we own" })).toBeVisible();
  expect(await main.locator("section h2").allTextContents()).toEqual([
    "A studio that builds its own products",
    "Our process",
    "Build products people can rely on.",
    "Next up: Your product",
    "Studio Newsletter",
  ]);
});

test("About alternates its section palettes and Products reuses the process cards after Workup", async ({ page }) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/about");
    const sections = page.getByRole("main").locator(":scope > section");
    await expect(sections.nth(1)).toHaveCSS("background-color", "rgb(20, 20, 19)");
    await expect(sections.nth(2)).toHaveCSS("background-color", "rgb(250, 249, 245)");
    await expect(sections.nth(3)).toHaveCSS("background-color", "rgb(20, 20, 19)");
    await expect(sections.nth(4)).toHaveCSS("background-color", "rgb(250, 249, 245)");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/products");
  const track = page.getByRole("region", { name: "How we build our products" });
  await expect(track.getByRole("heading", { level: 3 })).toHaveText([
    "Find the decision", "Scope the first release", "Explain the match", "Share progress and improve",
  ]);
  expect(await track.evaluate((element) =>
    Boolean((document.getElementById("portfolio")?.compareDocumentPosition(element) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING),
  )).toBe(true);
  expect(await track.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
});

test("Start shows the shared process cards below the project form", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/start");
  const main = page.getByRole("main");
  const form = main.locator("form").first();
  const track = main.getByRole("region", { name: "What happens after you send your brief" });

  await expect(form).toBeVisible();
  await expect(track.getByRole("heading", { level: 3 })).toHaveText([
    "Review your brief", "Clarify the first release", "Agree on the scope", "Plan the kickoff",
  ]);
  expect(await track.evaluate((element) => {
    const projectForm = element.closest("main")?.querySelector("form");
    return Boolean((projectForm?.compareDocumentPosition(element) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
  expect(await track.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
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
    "/start",
    "/journal",
    "/press",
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
    "/press": "Press and media",
    "/journal": "Journal",
    "/start": "Start a project",
    "/privacy": "Privacy policy",
    "/terms": "Terms and conditions",
    "/cookies": "Cookie policy",
    "/newsletter/confirm": "Confirm your subscription",
    "/newsletter/unsubscribe": "Unsubscribe from the newsletter",
    "/coming-soon": "Coming soon",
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
