import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3113";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname)) throw new Error("Use an isolated local demo instance.");
const shots = path.join(import.meta.dirname, "screenshots");
await mkdir(shots, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
const page = await context.newPage();
const password = "Orchard-Timber-Sky-634";
const stamp = Date.now();

async function api(ctx, route, data, method = data === undefined ? "GET" : "POST") {
  const res = await ctx.request.fetch(base + route, { method, data, headers: { Origin: base }, timeout: 120000 });
  if (!res.ok()) throw new Error(`${method} ${route}: ${res.status()} ${await res.text()}`);
  return res.json();
}
async function shot(route, filename, prepare) {
  const response = await page.goto(base + route, { waitUntil: "load", timeout: 120000 });
  if (!response?.ok() || new URL(page.url()).pathname !== route.split("?")[0]) throw new Error(`Could not capture ${route}`);
  await page.evaluate(() => document.fonts.ready);
  await prepare?.(page);
  await page.screenshot({ path: path.join(shots, filename + ".png"), animations: "disabled" });
  console.log(`Captured ${filename}`);
}
async function optional(action) {
  try { await action(); } catch (error) { console.warn(error.message); }
}

try {
  const { user } = await api(context, "/api/v1/auth/signup", { name: "Alex Rivera", email: `alex-${stamp}@case-study.example`, password });
  await api(context, "/api/v1/profile", {
    name: "Alex Rivera", headline: "Full-stack TypeScript developer",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Stripe", "PostgreSQL"],
    hourlyRateFloor: 55, hourlyRateTarget: 85,
  }, "PUT");
  await page.addInitScript(() => {
    localStorage.setItem("workup-theme", "light");
    localStorage.setItem("workup-feed-view", "list");
    localStorage.setItem("workup-tracker-view", "board");
  });
  await shot("/app/onboarding", "sc-12-onboarding", async (p) => {
    await p.getByRole("button", { name: "Skip", exact: true }).click();
    await p.getByText("Step 2 of 4").waitFor();
  });

  const operator = await browser.newContext();
  try {
    await api(operator, "/api/v1/auth/login", {
      email: process.env.CASE_STUDY_ADMIN_EMAIL ?? "operator@case-study.example",
      password: process.env.CASE_STUDY_ADMIN_PASSWORD ?? "Cobalt-Mesa-Cloud-642",
    });
    await api(operator, `/api/v1/admin/users/${user.id}`, { action: "plan", plan: "agency" }, "PATCH");
  } finally { await operator.close(); }

  const created = await api(context, "/api/v1/alerts", {
    name: "TypeScript and Node.js projects",
    rule: { keywords: ["next.js", "react", "typescript", "stripe", "dashboard", "node.js", "support emails", "zendesk"], excludeTerms: ["wordpress", "crypto"], minHourly: 50, maxProposals: 15, unknownPolicy: "pass" },
    delivery: "instant", channelIds: [],
  });
  const feed = await api(context, "/api/v1/jobs?limit=12");
  const jobs = feed.items ?? [];
  if (jobs.length < 4) throw new Error("Seed the built-in Workup demo listings before capturing.");
  const stages = ["applied", "interviewing", "saved", "drafting", "won", "saved", "lost"];
  const savedIds = [];
  for (const [index, job] of jobs.slice(0, stages.length).entries()) {
    const { saved } = await api(context, "/api/v1/pipeline", { jobId: job.id });
    savedIds.push(saved.id);
    await api(context, `/api/v1/pipeline/${saved.id}`, {
      status: stages[index], notes: "Sample case-study workflow.",
      outcomeValue: stages[index] === "won" ? 4200 : null,
    }, "PATCH");
  }
  const matched = await api(context, "/api/v1/jobs?matched=1&limit=12");
  const lead = matched.items?.find((job) => /triages support emails/i.test(job.title));
  if (!lead) throw new Error("Expected a matched demo listing whose proposal count is unknown.");
  const detail = `/app/jobs/${lead.id}`;
  await shot("/app", "sc-01-dashboard");
  await shot("/app/jobs", "sc-02-job-feed");
  await shot(detail, "sc-03-match-explanation", async (p) => {
    const match = p.getByText(/Matched alert|Fit against your profile/).first();
    await match.waitFor();
    await p.getByText(/Proposal count not available from this source/).first().waitFor();
    const panel = match.locator("xpath=ancestor::div[contains(@class, 'space-y-4')][1]/parent::div");
    await panel.screenshot({ path: path.join(shots, "hf-01-match-detail.png"), animations: "disabled" });
    await match.evaluate((element) => element.scrollIntoView({ block: "center" }));
  });
  const alertId = created.alert?.id ?? (await api(context, "/api/v1/alerts")).alerts?.[0]?.id;
  await shot(alertId ? `/app/alerts/${alertId}` : "/app/alerts/new", "sc-04-alert-preview", async (p) => {
    await p.getByText(/^\d+\s*\/\s*\d+ jobs$/).waitFor();
  });
  await shot("/app/settings/notifications", "sc-05-notification-settings");
  await shot("/app/pipeline", "sc-06-tracker");
  await optional(() => shot(detail, "sc-07-proposal-setup", async (p) => {
    const toolkit = p.getByRole("tablist", { name: "Application tools" });
    await toolkit.getByRole("tab", { name: "Proposal", exact: true }).click();
    await toolkit.evaluate((element) => element.scrollIntoView({ block: "center" }));
  }));
  await shot("/app/assistant", "sc-08-assistant");
  await shot("/app/insights", "sc-09-market-insights");
  await optional(async () => {
    await api(context, "/api/v1/team", { name: "Rivera Studio" });
    await api(context, `/api/v1/pipeline/${savedIds[0]}`, { shared: true }, "PATCH");
  });
  await shot("/app/team", "sc-10-team-workspace");
} finally {
  await browser.close();
}
