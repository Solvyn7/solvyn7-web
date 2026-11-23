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
    page.getByRole("link", { name: "Explore products" }),
  ).toHaveAttribute("href", "/products");
});

test("the public shell offers a skip link and keeps pricing and careers unlinked", async ({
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
  const portfolio = navigation
    .locator("summary")
    .filter({ hasText: /^Portfolio/ });
  await portfolio.click();
  await expect(
    navigation.getByRole("link", { name: "Workup" }),
  ).toHaveAttribute("href", "/products/workup");
  await page.keyboard.press("Escape");
  await expect(navigation.getByRole("link", { name: "Workup" })).toBeHidden();
  await expect(portfolio).toBeFocused();
  await expect(
    page
      .getByRole("navigation", { name: "Studio shortcuts" })
      .locator("summary")
      .filter({ hasText: /^Preview/ }),
  ).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name: "Privacy" }),
  ).toHaveAttribute("href", "/privacy");
  await expect(
    page.locator('a[href="/pricing"], a[href="/careers"]'),
  ).toHaveCount(0);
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
  await expect(
    navigation.getByRole("link", { name: "Start a project" }),
  ).toHaveAttribute("href", "/start");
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
  await expect(dialog.getByRole("status")).toContainText("No matches");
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
