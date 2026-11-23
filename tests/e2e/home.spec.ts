import { expect, test } from "@playwright/test";

test("the app renders the studio name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "SOLVYN7" })).toBeVisible();
});
