import { expect, test } from "@playwright/test";

test("the app renders the studio name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "SOLVYN7" })).toBeVisible();
});

test("the alternate section reverses the active palette", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.locator("main").evaluate((main) => {
    const section = document.createElement("section");
    section.className = "section-alternate";
    main.append(section);
  });

  const body = page.locator("body");
  const alternate = page.locator(".section-alternate");
  await expect(body).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(alternate).toHaveCSS("background-color", "rgb(255, 255, 255)");

  await page.locator("html").evaluate((root) => {
    root.dataset.theme = "light";
  });
  await expect(body).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(alternate).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(alternate).toHaveCSS("color", "rgb(255, 255, 255)");
});
