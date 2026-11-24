import { expect, test } from "@playwright/test";

test("the homepage presents the studio and its product and service paths", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /We build software that makes hard work clearer/,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Explore products/ }).first(),
  ).toHaveAttribute("href", "/products");
});

test("the public shell offers a skip link and groups public links and keeps preview pages unlinked", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const navigation = page.getByRole("navigation", {
    name: "Work",
    exact: true,
  });
  await expect(
    navigation.getByRole("link", { name: "Products" }),
  ).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing");
  const shortcuts = page.getByRole("navigation", { name: "Studio shortcuts" });
  await expect(shortcuts.locator("summary")).toHaveText([/Company/, /Portfolio/, /Policy/]);
  const portfolio = shortcuts.locator("summary").filter({ hasText: /^Portfolio/ });
  await portfolio.click();
  const workup = shortcuts.getByRole("link", { name: "Workup", exact: true });
  await expect(workup).toHaveAttribute("href", "/products/workup");
  await page.keyboard.press("Escape");
  await expect(workup).toBeHidden();
  await expect(portfolio).toBeFocused();
  await shortcuts.locator("summary").filter({ hasText: /^Company/ }).click();
  await expect(shortcuts.getByRole("link", { name: "Careers" })).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name: "Privacy" }),
  ).toHaveAttribute("href", "/privacy");
});

test("the mobile menu closes on Escape and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  expect(await page.locator("html").evaluate((root) => root.scrollWidth)).toBe(
    320,
  );
  const menu = page.getByRole("button", { name: "Open menu" });
  const navigation = page.getByRole("navigation", { name: "Site menu" });
  await expect(navigation).toBeHidden();
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(navigation.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  await navigation.getByRole("link", { name: "Products" }).focus();
  await page.keyboard.press("Escape");
  await expect(navigation).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await page.mouse.click(2, 2);
  await expect(navigation).toBeHidden();
  await expect(menu).toBeFocused();
});

test("the theme switch persists the selected palette", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const theme = page.getByRole("button", { name: "Dark mode" });
  await expect(theme).toHaveAttribute("aria-pressed", "false");
  await theme.click();
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("banner")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await page.getByRole("button", { name: "System theme" }).click();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
});

test("site search suggests topics and finds public products from another page", async ({
  page,
}) => {
  await page.goto("/about");
  const trigger = page.getByRole("button", { name: "Search site" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Search SOLVYN7" });
  const search = dialog.getByRole("searchbox");
  await expect(search).toBeFocused();
  await expect(dialog.getByRole("link", { name: "Services" })).toBeVisible();
  await search.fill("web development");
  await expect(dialog.getByRole("link", { name: "Services" })).toBeVisible();
  await search.fill("pricing");
  await expect(dialog.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing");
  await search.fill("leanloop");
  await dialog.getByRole("link", { name: "LeanLoop" }).click();
  await expect(
    page.getByRole("heading", { name: "LeanLoop", exact: true }),
  ).toBeVisible();
  await expect(dialog).toBeHidden();
  await trigger.click();
  await page.mouse.click(2, 2);
  await expect(trigger).toBeFocused();
});

test("the alternate section reverses the active palette", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const body = page.locator("body");
  const alternate = page
    .getByRole("main")
    .locator("section.section-alternate")
    .first();
  await expect(body).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(alternate).toHaveCSS("background-color", "rgb(255, 255, 255)");

  await page.locator("html").evaluate((root) => {
    root.dataset.theme = "light";
  });
  await expect(body).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(alternate).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(alternate).toHaveCSS("color", "rgb(255, 255, 255)");
});

test("Services and Process preview the next card and scroll horizontally", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  const services = page.getByRole("region", { name: /Services for designing/ });
  const process = page.getByRole("region", { name: "Our process" });
  const servicesSection = services.locator("xpath=ancestor::section");
  await expect(servicesSection).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(servicesSection).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(services.getByRole("heading", { level: 3 })).toHaveCount(9);
  await expect(process.getByRole("heading", { name: "Handoff" })).toBeAttached();

  for (const [width, visibleCards] of [[390, 1], [800, 2], [1440, 3]]) {
    await page.setViewportSize({ width, height: 844 });
    for (const track of [services, process]) {
      const peek = await track.evaluate((element, index) => {
        const nextCard = element.children[index].getBoundingClientRect();
        const right = element.getBoundingClientRect().right;
        return nextCard.left < right && nextCard.right > right;
      }, visibleCards);
      expect(peek).toBe(true);
    }
  }

  for (const track of [services, process]) {
    await expect(track).toHaveCSS("scrollbar-width", "none");
    await expect(track).toHaveCSS("scroll-behavior", "smooth");
    await track.focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  }
});

test("the showcase serves the Workup demo video", async ({ page, request }) => {
  await page.goto("/");
  const source = page.locator("main video source").first();
  await expect(source).toHaveAttribute("src", "/workup-demo.mp4");
  const response = await request.get("/workup-demo.mp4", {
    headers: { Range: "bytes=0-31" },
  });
  expect(response.status()).toBe(206);
  expect(response.headers()["content-type"]).toContain("video/mp4");
});
