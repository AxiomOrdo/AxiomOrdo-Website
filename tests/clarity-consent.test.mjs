import test, { after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.CLARITY_TEST_PLAYWRIGHT || "../apps/aopdf/node_modules/playwright");
const browser = await chromium.launch(process.env.CLARITY_TEST_CHROMIUM
  ? { executablePath: process.env.CLARITY_TEST_CHROMIUM }
  : {});
after(() => browser.close());

const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const home = file("index.html");
const landing = file("public/signal/index.html");
const js = file("public/analytics/clarity-consent.js");
const css = file("public/analytics/clarity-consent.css");

async function harness(t, origin = "https://www.axiomordo.com", width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 780 } });
  t.after(() => context.close());
  let requests = 0;
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === "www.clarity.ms") {
      requests++;
      assert.equal(url.href, "https://www.clarity.ms/tag/zohcx3rnaa?ref=bwt");
      return route.fulfill({contentType:"application/javascript", body:`
        window.clarityCalls = window.clarity.q || [];
        window.clarity = (...x) => window.clarityCalls.push(x);
        window.mockClarityLoaded = true;
      `});
    }
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/analytics/clarity-consent.js") {
      return route.fulfill({contentType:"application/javascript",body:js});
    }
    if (url.pathname === "/analytics/clarity-consent.css") {
      return route.fulfill({contentType:"text/css",body:css});
    }
    if (route.request().resourceType() !== "document") return route.abort();
    return route.fulfill({contentType:"text/html", body:url.pathname === "/signal/website-checker" ? file("public/signal/website-checker.html") : /^\/signal\/?$/.test(url.pathname) ? landing : home});
  });
  const page = await context.newPage();
  const open = path => page.goto(origin + path, {waitUntil:"domcontentloaded"});
  const buttons = () => ({
    allow: page.getByRole("button", {name:"Allow analytics"}),
    deny: page.getByRole("button", {name:"Keep analytics off"}),
    revoke: page.getByRole("button", {name:"Turn analytics off"}),
  });
  const loaded = () => page.waitForFunction(() => window.mockClarityLoaded);
  return { page, context, open, buttons, loaded, requests: () => requests };
}

test("homepage and Signal make no vendor request before a choice or after rejection", async t => {
  const h = await harness(t);
  await h.open("/");
  assert.ok(await h.buttons().allow.isVisible());
  assert.equal(h.requests(), 0);
  await h.buttons().deny.click();
  await h.open("/signal/");
  assert.equal(h.requests(), 0);
  assert.equal(await h.page.evaluate(() => window.clarity), undefined);
  assert.equal((await h.context.cookies()).filter(x => x.name.startsWith("_cl")).length, 0);
});

test("opt-in loads once and carries analytics-only consent across both pages", async t => {
  const h = await harness(t);
  await h.open("/");
  await h.buttons().allow.click();
  await h.loaded();
  assert.equal(h.requests(), 1);
  assert.deepEqual(await h.page.evaluate(() => window.clarityCalls[0]),
    ["consentv2", {analytics_storage:"granted",ad_storage:"denied"}]);
  await h.open("/signal/");
  await h.loaded();
  assert.equal(h.requests(), 2);
});

test("withdrawal stops loading on subsequent visits, including an already open tab", async t => {
  const h = await harness(t);
  await h.open("/#analytics-settings");
  await h.buttons().allow.click();
  await h.loaded();
  const other = await h.context.newPage();
  await other.goto("https://www.axiomordo.com/signal/");
  await other.waitForFunction(() => window.mockClarityLoaded);
  await Promise.all([h.page.waitForEvent("load"), other.waitForEvent("load"), h.buttons().revoke.click()]);
  assert.equal(h.requests(), 2);
  assert.equal(await other.evaluate(() => window.clarity), undefined);
  await h.open("/signal/");
  assert.equal(await h.page.evaluate(() => window.clarity), undefined);
});

test("scope excludes non-marketing URLs and marketing URLs carrying query data", async t => {
  const h = await harness(t);
  await h.open("/");
  await h.buttons().allow.click();
  await h.loaded();
  for (const path of ["/signal/?token=fictional", "/signal/es/", "/signal/sample-report.html",
    "/da/login", "/ao-pdf/", "/exhibitkit/builder", "/checkout", "/reports/private"]) {
    await h.open(path);
    assert.equal(await h.page.evaluate(() => window.clarity), undefined, path);
  }
  await h.open("/");
  await h.loaded();
  const sample = h.page.locator('a[href="/signal/sample-report.html"]').first();
  // Modified clicks do not navigate the current document, so the queued event can be inspected.
  await sample.dispatchEvent("click", {button:0, ctrlKey:true, bubbles:true});
  assert.deepEqual(await h.page.evaluate(() => window.clarityCalls.at(-1)), ["event","signal_sample_open"]);
  await sample.click();
  assert.equal(new URL(h.page.url()).pathname, "/signal/sample-report.html");
  assert.equal(await h.page.evaluate(() => window.clarity), undefined);
  assert.equal(h.requests(), 2);
});

test("390px preview lets users exercise controls without contacting the real project", async t => {
  const h = await harness(t, "https://preview.example.test", 390);
  await h.open("/signal/");
  await h.buttons().allow.click();
  assert.match(await h.page.getByRole("status").textContent(), /Preview only/);
  assert.equal(h.requests(), 0);
  const control = await h.page.locator("#analytics-settings").boundingBox();
  assert.ok(control.width <= 390);
  await h.buttons().revoke.click();
  assert.match(await h.page.getByRole("status").textContent(), /analytics is off/);
});

test("marketing events use fixed labels after consent", async t => {
  const h = await harness(t);
  await h.page.goto("https://www.axiomordo.com/", {referer:"https://www.google.co.uk/?q=example"});
  await h.buttons().allow.click();
  await h.loaded();
  assert.deepEqual(await h.page.evaluate(() => window.clarityCalls[1]), ["event","signal_source_google"]);
  for (const [path, selector, name] of [
    ["/", 'a[href="/signal/website-checker"]', "checker"],
    ["/", 'a[href="/signal#services"]', "prices"],
    ["/signal", 'a[href^="mailto:sales@axiomordo.com?"]', "quote"],
    ["/signal/website-checker", 'a[data-signal-portal]', "free_check"],
  ]) {
    await h.open(path);
    await h.loaded();
    await h.page.locator(selector).first().dispatchEvent("click", {button:0, ctrlKey:true, bubbles:true});
    assert.deepEqual(await h.page.evaluate(() => window.clarityCalls.at(-1)), ["event","signal_" + name + "_open"]);
  }
});
