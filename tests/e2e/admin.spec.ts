import { createHmac } from "node:crypto";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

test("the dashboard rejects unauthenticated access and has private response headers", async ({
  page,
  request,
}) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/sign-in$/);
  await expect(
    page.getByRole("heading", { name: "Studio sign-in" }),
  ).toBeVisible();
  const csv = await request.get("/api/admin/export/inquiries");
  expect(csv.status()).toBe(401);
  expect(csv.headers()["x-robots-tag"]).toContain("noindex");
  expect(csv.headers()["cache-control"]).toContain("no-store");
  expect(
    (
      await request.post("/api/admin-auth/sign-up/email", { data: {} })
    ).status(),
  ).toBe(404);
});

function authenticatorCode(base32: string) {
  let buffer = 0;
  let bits = 0;
  const decoded: number[] = [];
  for (const character of base32.toUpperCase().replaceAll("=", "")) {
    const value = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(character);
    if (value < 0) throw new Error("Invalid authenticator key.");
    buffer = (buffer << 5) | value;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      decoded.push((buffer >> bits) & 255);
    }
  }
  const stamp = Buffer.alloc(8);
  stamp.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30_000)));
  const mac = createHmac("sha1", Buffer.from(decoded)).update(stamp).digest();
  const position = mac.at(-1)! & 15;
  return String((mac.readUInt32BE(position) & 0x7fffffff) % 1_000_000).padStart(
    6,
    "0",
  );
}

test("an invited owner enrolls an authenticator before accessing the dashboard", async ({
  page,
  request,
}) => {
  test.skip(
    process.env.ADMIN_E2E !== "1",
    "Needs a dedicated local dashboard test database.",
  );
  test.setTimeout(120_000);
  const uri = new URL(process.env.MONGODB_URI ?? "mongodb://invalid.invalid/");
  expect(
    uri.hostname === "127.0.0.1" && uri.pathname.startsWith("/solvyn7_phasec"),
  ).toBe(true);
  const email = "owner@example.test";
  const password = "Local-only test password 893!";
  const provision = execFileSync(process.execPath, ["scripts/seed-owner.mjs"], {
    encoding: "utf8",
    env: { ...process.env, ADMIN_OWNER_EMAIL: email },
  });
  const invite = provision.match(
    /https?:\/\/[^\s]+\/admin\/invite\?token=[a-f0-9]{64}/,
  )?.[0];
  expect(invite).toBeTruthy();
  await page.goto(invite!);
  await page.getByLabel("Name").fill("Test Owner");
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Accept invitation" }).click();
  await expect(page.getByRole("status")).toContainText("Account created");
  await page.getByRole("link", { name: "Go to sign-in" }).click();
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/security$/);
  expect((await page.request.get("/api/admin/export/inquiries")).status()).toBe(
    401,
  );

  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Set up authenticator" }).click();
  const secret = (await page.locator("code").textContent())?.trim();
  const backupCode = (await page.locator("pre").textContent())
    ?.trim()
    .split(/\s+/)[0];
  expect(secret).toBeTruthy();
  expect(backupCode).toBeTruthy();
  await page.getByLabel("Authenticator code").fill(authenticatorCode(secret!));
  await page.getByRole("button", { name: "Verify code" }).click();
  await expect(
    page.getByRole("heading", { name: "Studio overview" }),
  ).toBeVisible();
  const reviewDirectory = process.env.ADMIN_REVIEW_DIR;
  if (reviewDirectory)
    await page.screenshot({
      path: join(reviewDirectory, "overview.png"),
      fullPage: true,
    });

  await page
    .getByRole("navigation", { name: "Dashboard" })
    .getByRole("link", { name: "Products" })
    .click();
  await page.getByRole("link", { name: "New record" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Dashboard test product");
  await page.getByLabel("Slug").fill("dashboard-test-product");
  await page
    .getByLabel("One-line description")
    .fill("A locally verified preview.");
  await page.getByLabel("Status").selectOption("coming_soon");
  await page.getByLabel("Publish on the public site").check();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toContainText("Changes saved");
  expect((await page.request.get("/api/admin/export/products")).status()).toBe(
    200,
  );
  await page.goto("/products/dashboard-test-product");
  await expect(
    page.getByRole("heading", { name: "Dashboard test product" }),
  ).toBeVisible();

  await page.goto("/admin/products");
  if (reviewDirectory)
    await page.screenshot({
      path: join(reviewDirectory, "products.png"),
      fullPage: true,
    });
  await page.goto("/admin/settings");
  await page
    .getByLabel("Public contact email")
    .fill("studio-review@example.test");
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByRole("status")).toContainText("Settings saved");
  if (reviewDirectory)
    await page.screenshot({
      path: join(reviewDirectory, "settings.png"),
      fullPage: true,
    });
  await page.goto("/contact");
  await expect(
    page.getByRole("link", { name: "studio-review@example.test" }),
  ).toBeVisible();

  await page.goto("/admin");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/sign-in$/);
  expect((await request.get("/api/admin/export/products")).status()).toBe(401);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByLabel("Authenticator code")).toBeVisible();
  expect((await page.request.get("/api/admin/export/products")).status()).toBe(
    401,
  );
  await page.getByRole("button", { name: "Use a backup code" }).click();
  await page.getByLabel("Backup code").fill(backupCode!);
  await page.getByRole("button", { name: "Verify code" }).click();
  await expect(
    page.getByRole("heading", { name: "Studio overview" }),
  ).toBeVisible();
});
