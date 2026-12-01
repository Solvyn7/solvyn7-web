import { readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const dir = import.meta.dirname;
const root = path.resolve(dir, "../../..");
const brief = JSON.parse(await readFile(path.join(dir, "brief.json"), "utf8"));
const data = async (file, mime) => `data:${mime};base64,${(await readFile(file)).toString("base64")}`;
const [inter, cal, mark, css] = await Promise.all([
  data(path.join(root, "marketing/social/fonts/inter-latin.woff2"), "font/woff2"),
  data(path.join(root, "marketing/social/fonts/cal-sans-latin.woff2"), "font/woff2"),
  data(path.join(root, "apps/web/public/logos/workup-mark-dark.png"), "image/png"),
  readFile(path.join(root, "apps/web/app/globals.css"), "utf8"),
]);
const theme = css.match(/^:root\[data-theme="dark"\] \{[^}]+}/m)?.[0];
if (!theme) throw new Error("Workup dark theme is missing.");
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const mast = (label) => `<header><div class="brand"><img src="${mark}" alt="">${esc(brief.brand)}</div><span>${esc(label)}</span></header>`;
const heading = (item) => `<h1>${esc(item.headline)}</h1><p>${esc(item.description)}</p>`;
const foot = (text) => `<footer><span>WORKUP / ${esc(brief.publisher.toUpperCase())}</span><span>${esc(text)}</span></footer>`;

const browser = await chromium.launch({ channel: "chrome" });
async function render(name, height, layout, body) {
  const page = await browser.newPage({ viewport: { width: 1600, height } });
  try {
    await page.setContent(`<!doctype html><html lang="en" data-theme="dark"><style>
      @font-face{font-family:Inter;src:url(${inter})} @font-face{font-family:Cal;src:url(${cal})}
      ${theme}
      *{box-sizing:border-box}body{margin:0;color:#f5f5f5;background:#111;font:24px Inter,sans-serif}
      article{width:1600px;height:${height}px;padding:54px 64px;display:flex;flex-direction:column;gap:37px;background:radial-gradient(ellipse at 88% 18%,#222 0%,#111 62%)}
      header,footer{display:flex;align-items:center;justify-content:space-between;color:#b3b3b3;font-size:19px;letter-spacing:.095em;text-transform:uppercase}
      header{border-bottom:1px solid #393939;padding-bottom:23px}footer{margin-top:auto;border-top:1px solid #393939;padding-top:22px;font-size:16px}
      .brand{display:flex;align-items:center;gap:15px;font:34px Cal,sans-serif;letter-spacing:0;color:#fff;text-transform:none}.brand img{height:42px;width:42px;object-fit:contain}
      h1{font:72px/.99 Cal,sans-serif;letter-spacing:-.022em;margin:0 0 16px}p{color:#bcbcbc;margin:0;line-height:1.44}
      .cover-grid{display:grid;grid-template-columns:520px minmax(0,1fr);align-items:center;gap:42px;flex:1;min-height:0}.cover-grid h1{font-size:88px}
      .evidence{margin:0;border:1px solid #555;border-radius:20px;overflow:hidden;background:#1b1b1b}.evidence img{display:block;width:100%;height:auto}.evidence figcaption{padding:17px 22px;color:#c6c6c6;font-size:17px}
      .flow h1{font-size:67px}.flow-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:12px;align-items:stretch}.stage{position:relative;display:grid;align-content:center;min-height:107px;border:1px solid #424242;border-radius:14px;padding:12px;text-align:center;font-size:19px;font-weight:600;background:#1c1c1c}
      .stage:not(:last-child)::after{content:"›";position:absolute;right:-11px;top:39px;color:#c5c5c5;z-index:1}.stage.focus{background:#f2f2f2;color:#111;border-color:#fff}
      .arch-grid{display:grid;grid-template-columns:1fr 385px;gap:32px}.stack{display:grid;gap:12px}.clients{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.chip,.layer,.worker{border:1px solid #494949;border-radius:14px;background:#1d1d1d;padding:18px 20px;text-align:center;font-size:21px}
      .layer{font-size:24px;padding:20px}.layer.primary{background:#efefef;color:#151515;border-color:#fff;font-weight:700}.connector{text-align:center;font-size:23px;color:#aaa;line-height:1}.worker{text-align:left;padding:27px;display:grid;align-content:center;gap:16px}.worker h2{font:39px Cal,sans-serif;margin:0}.worker ul{margin:0;padding-left:25px;color:#c7c7c7;line-height:1.7}.worker p{font-size:17px}
    </style><body><article class="${layout}">${body}</article></body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode()));
      for (const element of document.querySelectorAll("article, h1, footer, .flow-grid, .arch-grid, .cover-grid")) {
        const r = element.getBoundingClientRect();
        if (r.right > innerWidth + 1 || r.bottom > innerHeight + 1) throw new Error("Visual content exceeds the artboard.");
      }
    });
    await page.screenshot({ path: path.join(dir, `${name}.png`), animations: "disabled" });
  } finally { await page.close(); }
}

try {
  await render("di-01-lead-decision-flow", 600, "flow", `${mast(brief.flow.eyebrow)}
    <div>${heading(brief.flow)}</div><div class="flow-grid">${brief.flow.stages.map((stage) => `<div class="stage${stage === "Explain" ? " focus" : ""}">${esc(stage)}</div>`).join("")}</div>${foot("Lead decision flow")}`);
  await render("ar-01-system-architecture", 900, "architecture", `${mast(brief.architecture.eyebrow)}
    <div>${heading(brief.architecture)}</div><div class="arch-grid"><div class="stack">
    <div class="clients">${brief.architecture.clients.map((client) => `<div class="chip">${esc(client)}</div>`).join("")}</div>
    <div class="connector">↓</div><div class="layer primary">Next.js web tier · /api/v1</div><div class="connector">↓</div>
    <div class="layer">Shared server services</div><div class="connector">↓</div><div class="layer">PostgreSQL</div>
    </div><div class="worker"><h2>Background worker</h2><ul>${brief.architecture.worker.map((item) => `<li>${esc(item)}</li>`).join("")}</ul><p>Uses the same server services and database.</p></div></div>${foot("System architecture")}`);
  if (!process.argv.includes("--diagrams-only")) {
    const photo = await data(path.join(dir, "screenshots", brief.cover.screenshot), "image/png");
    await render("hf-01-case-study-cover", 900, "cover", `${mast(brief.cover.eyebrow)}
      <div class="cover-grid"><div>${heading(brief.cover)}</div><figure class="evidence"><img src="${photo}" alt=""><figcaption>Actual product capture · labeled demo data</figcaption></figure></div>${foot("Product case study")}`);
  }
} finally { await browser.close(); }
