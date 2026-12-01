import { expect, test } from "@playwright/test";

test("the homepage presents the studio and its product and service paths", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /Make the hard work easier\. We build products that make everyday decisions clearer\. We help founders and small teams ship theirs\./,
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
  const pricing = navigation.getByRole("link", { name: "Pricing" });
  await expect(pricing).toHaveAttribute("href", "/pricing");
  await expect(pricing).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await pricing.hover();
  await expect(pricing).toHaveCSS("background-color", "rgb(168, 53, 19)");
  const shortcuts = page.getByRole("navigation", { name: "Studio shortcuts" });
  await expect(shortcuts.locator("summary")).toHaveText([/Company/, /Portfolio/, /Policy/]);
  const portfolio = shortcuts.locator("summary").filter({ hasText: /^Portfolio/ });
  await expect(portfolio).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await portfolio.hover();
  await expect(portfolio).toHaveCSS("background-color", "rgb(168, 53, 19)");
  await portfolio.click();
  const workup = shortcuts.getByRole("link", { name: "Workup", exact: true });
  await expect(workup).toHaveAttribute("href", "/products#workup");
  await page.keyboard.press("Escape");
  await expect(workup).toBeHidden();
  await expect(portfolio).toBeFocused();
  await shortcuts.locator("summary").filter({ hasText: /^Company/ }).click();
  await expect(shortcuts.getByRole("link", { name: "Careers" })).toHaveCount(0);
  await expect(shortcuts.getByRole("link", { name: "Journal" })).toHaveAttribute("href", "/journal");
  await expect(shortcuts.locator('a[href^="/journal/"]')).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Footer" })
      .getByRole("link", { name: "Privacy" }),
  ).toHaveAttribute("href", "/privacy");

  const askAi = page.getByRole("navigation", { name: "Ask AI about SOLVYN7" });
  const providers = [
    ["ChatGPT", "chatgpt.com"],
    ["Claude", "claude.ai"],
    ["Perplexity", "www.perplexity.ai"],
    ["AI Mode", "www.google.com"],
    ["Grok", "grok.com"],
  ];
  const prompts = [];
  for (const [name, host] of providers) {
    const link = askAi.getByRole("link", { name: new RegExp(name) });
    await expect(link).toHaveAttribute("target", "_blank");
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.hostname).toBe(host);
    if (name === "AI Mode") expect(url.searchParams.get("udm")).toBe("50");
    prompts.push(url.searchParams.get("q"));
  }
  expect(new Set(prompts).size).toBe(1);
  expect(prompts[0]?.split("\n")).toHaveLength(4);
  expect(prompts[0]).toContain("SOLVYN7");
  expect(prompts[0]).toContain("Workup");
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
  const productsLink = navigation.getByRole("link", { name: "Products" });
  await expect(productsLink).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await productsLink.hover();
  await expect(productsLink).toHaveCSS("background-color", "rgb(168, 53, 19)");
  await productsLink.focus();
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
    "rgb(244, 241, 233)",
  );
  await page.getByRole("button", { name: "System theme" }).click();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(250, 249, 245)",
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
  await expect(dialog.getByRole("link", { name: "LeanLoop" })).toHaveCount(0);
  await search.fill("workup");
  await dialog.getByRole("link", { name: "Workup" }).click();
  await expect(
    page.getByRole("heading", { name: "Workup", exact: true }),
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
  await expect(body).toHaveCSS("background-color", "rgb(20, 20, 19)");
  await expect(alternate).toHaveCSS("background-color", "rgb(250, 249, 245)");

  await page.locator("html").evaluate((root) => {
    root.dataset.theme = "light";
  });
  await expect(body).toHaveCSS("background-color", "rgb(250, 249, 245)");
  await expect(alternate).toHaveCSS("background-color", "rgb(20, 20, 19)");
  await expect(alternate).toHaveCSS("color", "rgb(244, 241, 233)");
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
  await expect(servicesSection).toHaveCSS("background-color", "rgb(20, 20, 19)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(servicesSection).toHaveCSS("background-color", "rgb(250, 249, 245)");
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

test("the Workup launch showcase links to the product and fits the content width", async ({ page, request }) => {
  await page.goto("/");
  const showcase = page.getByRole("region", { name: /Meet Workup/ });
  await expect(showcase.getByText("New launch")).toBeVisible();
  await expect(showcase.getByRole("link", { name: "Visit Workup" })).toHaveAttribute("href", "https://useworkup.com/");
  await expect(showcase.getByRole("link", { name: "Read the case study" })).toHaveAttribute("href", "/products/workup/case-study");
  const artwork = showcase.getByRole("img", { name: /Workup freelance lead inbox/ });
  await artwork.scrollIntoViewIfNeeded();
  await expect.poll(() => artwork.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const response = await request.get("/workup-demo.mp4", {
    headers: { Range: "bytes=0-31" },
  });
  expect(response.status()).toBe(206);
  expect(response.headers()["content-type"]).toContain("video/mp4");

  const ratio = await artwork.evaluate((element) => {
    const image = element as HTMLImageElement;
    return image.naturalWidth / image.naturalHeight;
  });
  const heading = page.getByRole("main").getByRole("heading", { level: 1 });
  let desktopWidth = 0;
  for (const width of [360, 768, 1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const frame = (await artwork.boundingBox())!;
    const title = (await heading.boundingBox())!;
    const panel = (await showcase.boundingBox())!;
    expect(panel.x).toBeCloseTo(title.x, 0);
    expect(frame.x).toBeGreaterThan(panel.x);
    expect(frame.width / frame.height).toBeCloseTo(ratio, 2);
    expect(frame.x + frame.width).toBeLessThan(width);
    if (width === 1440) desktopWidth = frame.width;
    if (width === 2560) expect(frame.width).toBe(desktopWidth);
  }
});
