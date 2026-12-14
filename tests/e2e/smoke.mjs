// E2E smoke test. Usage: BASE_URL=http://localhost:3000 node tests/e2e/smoke.mjs [screenshotDir]
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SHOTS = process.argv[2];
const ROUTES = ["/", "/alianza", "/kiilonova", "/pay-mex", "/productos/commerce", "/productos/safe", "/productos/financial-infrastructure",
  "/productos/solution", "/productos/trade", "/productos/intelligence", "/quant-lab", "/quant-lab/mathematical-foundations",
  "/quant-lab/market-microstructure", "/quant-lab/hft", "/venture-studio", "/venture-studio/portfolio", "/open-banking", "/industries",
  "/technology", "/security", "/demo", "/investors", "/investors/2027", "/data-room", "/about", "/contact", "/legal"];

let failures = 0;
const fail = (m) => { failures++; console.error("FAIL", m); };

const browser = await chromium.launch();
for (const vp of [{ name: "mobile", width: 375, height: 800 }, { name: "desktop", width: 1440, height: 900 }]) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  for (const r of ROUTES) {
    errors.length = 0;
    const res = await page.goto(BASE + r, { waitUntil: "networkidle" });
    if (!res || res.status() !== 200) fail(`${vp.name} ${r} status ${res?.status()}`);
    if (!(await page.locator("h1").first().isVisible())) fail(`${vp.name} ${r} no visible h1`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) fail(`${vp.name} ${r} horizontal overflow ${overflow}px`);
    if (errors.length) fail(`${vp.name} ${r} console errors: ${errors.join(" | ").slice(0, 300)}`);
    if (SHOTS && ["/", "/demo", "/quant-lab/hft", "/venture-studio/portfolio"].includes(r)) {
      await page.screenshot({ path: `${SHOTS}/${vp.name}${r.replaceAll("/", "_") || "_home"}.png`, fullPage: r === "/" });
    }
  }
  await page.close();
}

// Language toggle persists and swaps visible text.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator(".lang-toggle").click();
  if ((await page.evaluate(() => document.documentElement.dataset.lang)) !== "en") fail("lang toggle did not switch to en");
  await page.reload({ waitUntil: "networkidle" });
  const h1 = await page.locator("h1").innerText();
  if (!h1.startsWith("Intelligence that connects")) fail(`english h1 after reload: ${h1}`);
  // Demo interaction: switch HFT scenario to degraded feed.
  await page.goto(BASE + "/demo#hft", { waitUntil: "networkidle" });
  await page.locator("#hft .seg button").nth(3).click();
  if ((await page.locator("#hft .seg button").nth(3).getAttribute("aria-pressed")) !== "true") fail("hft scenario not selected");
  await page.close();
}

// Vault fails closed without credentials; forms reject cross-origin and accept valid same-origin payloads.
{
  const vault = await fetch(BASE + "/data-room/vault");
  if (![401, 503].includes(vault.status)) fail(`vault status ${vault.status}`);
  const proposal = await fetch(BASE + "/data-room/vault/propuesta-2027");
  if (![401, 503].includes(proposal.status)) fail(`proposal status ${proposal.status}`);
  const host = new URL(BASE).host;
  const body = JSON.stringify({ name: "Ana", company: "Demo", role: "CFO", email: "ana@demo.mx", interest: "FX Shield", challenge: "FX", consent: true });
  const cross = await fetch(BASE + "/api/forms/meeting", { method: "POST", headers: { "content-type": "application/json", origin: "https://evil.example" }, body });
  if (cross.status !== 403) fail(`cross-origin form status ${cross.status}`);
  const ok = await fetch(BASE + "/api/forms/meeting", { method: "POST", headers: { "content-type": "application/json", origin: `http://${host}` }, body });
  const j = await ok.json();
  if (ok.status !== 200 || !j.success) fail(`same-origin form ${ok.status} ${JSON.stringify(j)}`);
  const bad = await fetch(BASE + "/api/forms/meeting", { method: "POST", headers: { "content-type": "application/json", origin: `http://${host}` }, body: JSON.stringify({ ...JSON.parse(body), challenge: "mi token es abc" }) });
  if (bad.status !== 422) fail(`sensitive data not rejected: ${bad.status}`);
}

await browser.close();
console.log(failures ? `${failures} failure(s)` : `e2e smoke passed (${ROUTES.length} routes × 2 viewports)`);
process.exit(failures ? 1 : 0);
