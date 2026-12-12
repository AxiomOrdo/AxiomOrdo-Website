import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import test, { after, before } from "node:test";

import playwright from "../apps/aopdf/node_modules/playwright/index.js";
import { publicProjectRoute } from "../scripts/da-trial/preview-routes.mjs";

const require = createRequire(import.meta.url);
const { PDFDocument } = require("../apps/aopdf/node_modules/pdf-lib");
const { chromium } = playwright;

const baseUrl = "http://127.0.0.1:4176";
let server;
let browser;

test("architecture breadcrumbs preserve URL encoding and configured routes cannot execute path markup", async () => {
  const configuration = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  // Local fixture serves actual public assets using the checked-in architecture
  // rewrite rules. Vite's SPA fallback does not implement Vercel rewrites.
  const fixture = createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, 'http://fixture.invalid').pathname;
      let destination = pathname;
      for (const rule of configuration.rewrites) {
        if (rule.source === pathname) { destination = rule.destination; break; }
        const prefix = rule.source.split('/:path*')[0];
        if (rule.source.endsWith('/:path*') && pathname.startsWith(`${prefix}/`)) {
          destination = rule.destination.replace(':path*', pathname.slice(prefix.length + 1));
          break;
        }
      }
      // Do not decode attacker input or synthesize a fallback template. Unknown
      // routes must resolve to an existing asset, just as configured in Vercel.
      const asset = new URL(`../public${destination}`, import.meta.url);
      if (!asset.href.startsWith(new URL('../public/', import.meta.url).href)) throw new Error('outside public');
      const content = await readFile(asset);
      response.writeHead(200, { 'Content-Type': destination.endsWith('.html') ? 'text/html' : 'application/octet-stream' });
      response.end(content);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain' });
      response.end('Not found');
    }
  });
  await new Promise((resolve) => fixture.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${fixture.address().port}`;
  const page = await browser.newPage();
  try {
    await page.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await page.addInitScript(() => { window.__breadcrumbExecuted = false; });
    const ordinary = await page.goto(`${origin}/platforms/meriden`);
    assert.equal(ordinary.status(), 200);
    assert.deepEqual(await page.locator('#crumbs a').evaluateAll((links) => links.map((link) => [link.textContent, link.getAttribute('href')])), [
      ['Home', '/'], ['Platforms', '/platforms'],
    ]);
    assert.equal(await page.locator('#crumbs [aria-current="page"]').textContent(), 'Meriden Compliance');
    for (const payload of [
      '<img src=x onerror="window.__breadcrumbExecuted=true">',
      '%3Csvg%20onload%3Dwindow.__breadcrumbExecuted%3Dtrue%3E',
      '&lt;img src=x onerror=window.__breadcrumbExecuted=true&gt;',
      'space label', '日本語', 'nested/child', '%2522%253E%253Cscript%253E',
    ]) {
      const target = new URL(`/platforms/${payload}`, origin);
      const result = await page.goto(target.href);
      assert.equal(result.status(), 404, target.pathname);
      assert.equal(await page.evaluate(() => window.location.pathname), target.pathname);
      assert.equal(await page.evaluate(() => window.__breadcrumbExecuted), false);
      assert.equal(await page.locator('#crumbs img, #crumbs svg, #crumbs script').count(), 0);
      // The actual template remains reachable with arbitrary query/hash input;
      // those inputs must not become breadcrumb labels or HTML nodes.
      await page.goto(`${origin}/architecture-v2/index.html?label=${encodeURIComponent(payload)}#${encodeURIComponent(payload)}`);
      assert.equal(await page.locator('#crumbs a').count(), 0);
      assert.equal(await page.getByRole('navigation', { name: 'Breadcrumb', exact: true }).count(), 0);
      assert.equal(await page.evaluate(() => window.__breadcrumbExecuted), false);
      assert.equal(await page.locator('#crumbs img, #crumbs svg, #crumbs script').count(), 0);
    }
  } finally {
    await page.close();
    await new Promise((resolve) => fixture.close(resolve));
  }
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // Vite is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Vite did not start within 15 seconds");
}

before(async () => {
  server = spawn(
    process.execPath,
    ["node_modules/vite/bin/vite.js", "--host", "127.0.0.1", "--port", "4176"],
    { cwd: new URL("..", import.meta.url), stdio: "pipe" },
  );
  await waitForServer();
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  await browser?.close();
  server?.kill("SIGTERM");
});

// Exercise the built HTML and actual architecture pages, including full-document
// navigation. Vite's development SPA fallback cannot reveal these regressions.
async function withBuiltHomepage(run) {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  const fixture = createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, 'http://fixture.invalid').pathname;
      let destination = pathname;
      for (const rule of config.rewrites) {
        if (rule.source === pathname) { destination = rule.destination; break; }
        const prefix = rule.source.split('/:path*')[0];
        if (rule.source.endsWith('/:path*') && pathname.startsWith(`${prefix}/`)) {
          destination = rule.destination.replace(':path*', pathname.slice(prefix.length + 1));
          break;
        }
      }
      const file = pathname === '/' ? new URL('../dist/index.html', import.meta.url)
        : new URL(`../public${destination}`, import.meta.url);
      if (pathname !== '/' && !file.href.startsWith(new URL('../public/', import.meta.url).href)) throw new Error('outside fixture');
      const content = await readFile(file);
      const type = file.pathname.endsWith('.js') ? 'text/javascript' : file.pathname.endsWith('.png') ? 'image/png' : file.pathname.endsWith('.svg') ? 'image/svg+xml' : 'text/html';
      response.writeHead(200, { 'Content-Type': type });
      response.end(content);
    } catch { response.writeHead(404); response.end('Not found'); }
  });
  await new Promise(resolve => fixture.listen(0, '127.0.0.1', resolve));
  try { await run(`http://127.0.0.1:${fixture.address().port}`); }
  finally { await new Promise(resolve => fixture.close(resolve)); }
}

test('built homepage About and Contact links load their server pages', async () => {
  await withBuiltHomepage(async origin => {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        for (const [path, title] of [['/company/about', 'About AxiomOrdo Ltd'], ['/contact', 'Contact AxiomOrdo']]) {
          await page.goto(origin, { waitUntil: 'networkidle' });
          const count = await page.locator(`a[href="${path}"]`).count();
          assert.ok(count >= 2, 'header and footer paths are present');
          for (let i = 0; i < count; i++) {
            await page.goto(origin, { waitUntil: 'networkidle' });
            await page.locator(`a[href="${path}"]`).nth(i).click();
            await page.getByRole('heading', { name: title, exact: true }).waitFor({ timeout: 3000 });
            assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), `https://www.axiomordo.com${path}`);
          }
        }
      } finally { await page.close(); }
    }
  });
});

test('initial homepage is readable and preserves priority navigation without JavaScript', async () => {
  await withBuiltHomepage(async origin => {
    for (const width of [1440, 390, 320]) {
      const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } });
      const page = await context.newPage();
      try {
        await page.goto(origin);
        const layout = await page.evaluate(() => {
          const main = document.querySelector('main');
          const nav = document.querySelector('nav[aria-label="Primary"]');
          return { background: getComputedStyle(main).backgroundColor, navTop: nav.getBoundingClientRect().top, titleTop: document.querySelector('h1').getBoundingClientRect().top, overflow: document.documentElement.scrollWidth > innerWidth };
        });
        assert.equal(layout.background, 'rgb(246, 243, 235)', 'initial paper background');
        assert.ok(layout.navTop < layout.titleTop, 'primary navigation precedes the hero');
        assert.equal(layout.overflow, false);
        for (const href of ['/contact', '/company/about', '/signal', '/ao-pdf/', 'https://ards.axiomordo.com/', '/legal/ico-registration/']) {
          assert.ok(await page.locator(`a[href="${href}"]`).count(), `initial HTML preserves ${href}`);
        }
        assert.match(await page.locator('body').innerText(), /fully automated customer journey is not yet live/);
      } finally { await context.close(); }
    }
  });
});

test('homepage footer navigation has readable text contrast', async () => {
  await withBuiltHomepage(async origin => {
    const page = await browser.newPage();
    try {
      await page.goto(origin, { waitUntil: 'networkidle' });
      const contrast = await page.locator('nav[aria-label="Footer"] a').first().evaluate(link => {
        const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
        const ctx = canvas.getContext('2d');
        const background = getComputedStyle(link.closest('footer')).backgroundColor;
        ctx.fillStyle = background; ctx.fillRect(0, 0, 1, 1);
        const bg = ctx.getImageData(0, 0, 1, 1).data;
        ctx.fillStyle = getComputedStyle(link).color; ctx.fillRect(0, 0, 1, 1);
        const fg = ctx.getImageData(0, 0, 1, 1).data;
        const luminance = rgb => [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => { const x = rgb[i] / 255; return sum + weight * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); }, 0);
        return (luminance(fg) + 0.05) / (luminance(bg) + 0.05);
      });
      assert.ok(contrast >= 4.5, `footer contrast ${contrast.toFixed(2)}:1`);
    } finally { await page.close(); }
  });
});

test("homepage leads buyers to Signal options, group brands and insights", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  await assert.doesNotReject(() =>
    page.getByRole("link", { name: /check your website for free/i }).first().waitFor(),
  );
  assert.equal(
    await page.getByRole("link", { name: /check your website for free/i }).first().getAttribute("href"),
    "/signal/website-checker",
  );
  assert.ok(
    await page.getByRole("link", { name: /read about the gate zero/i }).count() >= 1,
    "Gate Zero pilot link should be visible",
  );
  assert.ok(
    await page.getByRole("link", { name: /browse all meriden compliance insights/i }).count() >= 1,
    "Insights link should be visible",
  );
  const body = await page.locator("body").innerText();
  assert.doesNotMatch(body, /try document assurance/i);
  assert.doesNotMatch(body, /nine specialist platforms/i);
  assert.doesNotMatch(body, /nine platforms/i);
  assert.doesNotMatch(body, /in development/i);
  assert.doesNotMatch(body, /register interest/i);
  assert.doesNotMatch(body, /seeking venture funding/i);
  assert.doesNotMatch(body, /placeholder hub/i);
  await page.close();
});

test("homepage makes company identity and founder verification public", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  await assert.doesNotReject(() =>
    page.getByRole("link", { name: /founder: phillip inzaghi/i }).waitFor(),
  );
  assert.equal(
    await page.getByRole("link", { name: /companies house record/i }).first().getAttribute("href"),
    "https://find-and-update.company-information.service.gov.uk/company/17179868",
  );
  assert.ok(
    await page.getByRole("link", { name: /ico registration zc216112/i }).count() >= 1,
    "ICO registration should be linked from the homepage",
  );
  await page.close();
});

test("Gate Zero is presented as a construction evidence pilot with an enquiry path", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const body = await page.locator("body").innerText();

  assert.match(body, /Gate Zero/);
  assert.match(body, /construction evidence/i);
  assert.match(body, /pilot enquiries are open/i);
  assert.match(body, /building safety regulator/i);
  assert.doesNotMatch(body, /buy now/i);
  assert.doesNotMatch(body, /download a sample handover/i);
  assert.doesNotMatch(body, /recorded engine results/i);
  const enquiry = page.getByRole("link", { name: /read about the gate zero construction evidence pilot/i });
  assert.equal(await enquiry.getAttribute("href"), "https://gate-zero.tech/");
  await page.close();
});

test("JavaScript-independent fallback exposes the same buyer paths", async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl, { waitUntil: "load" });
  const body = await page.locator("body").innerText();

  assert.match(body, /Meriden/);
  assert.match(body, /Gate Zero/);
  assert.match(body, /Phillip Inzaghi/);
  assert.doesNotMatch(body, /seeking venture funding/i);
  assert.doesNotMatch(body, /try document assurance/i);
  assert.equal(
    await page.getByRole("link", { name: /check your website for free/i }).first().getAttribute("href"),
    "/signal/website-checker",
  );

  await context.close();
});

test("buyer journey remains visible on a mobile viewport", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5_000);
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  await assert.doesNotReject(() =>
    page.getByRole("link", { name: /check your website for free/i }).first().waitFor(),
  );
  await assert.doesNotReject(() =>
    page.getByRole("heading", { name: "Ordo Signal", exact: true }).waitFor(),
  );
  const body = await page.locator("body").innerText();
  assert.doesNotMatch(body, /seeking venture funding/i);

  await page.close();
});

test("both public sample files are distinct, synthetic one-page PDFs", async () => {
  const paths = [
    new URL("../public/samples/axiomordo-synthetic-source-a.pdf", import.meta.url),
    new URL("../public/samples/axiomordo-synthetic-source-b.pdf", import.meta.url),
  ];
  const files = await Promise.all(paths.map((path) => readFile(path)));
  const documents = await Promise.all(files.map((file) => PDFDocument.load(file)));

  assert.deepEqual(documents.map((document) => document.getPageCount()), [1, 1]);
  assert.deepEqual(
    documents.map((document) => document.getTitle()),
    ["Synthetic Gateway 2 Source A", "Synthetic Gateway 2 Source B"],
  );
  assert.notEqual(
    createHash("sha256").update(files[0]).digest("hex"),
    createHash("sha256").update(files[1]).digest("hex"),
  );
});

test("AO-PDF merges both public samples into a downloaded two-page file", async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(15_000);
  await page.addInitScript(() => {
    Object.defineProperty(window, "showSaveFilePicker", {
      configurable: true,
      value: undefined,
    });
  });
  const transmittedMethods = [];
  page.on("request", (request) => {
    if (["POST", "PUT", "PATCH"].includes(request.method())) {
      transmittedMethods.push(request.method());
    }
  });
  await page.goto(`${baseUrl}/ao-pdf/tools/merge/index.html`, { waitUntil: "networkidle" });
  await page.locator('input[type="file"]').setInputFiles([
    fileURLToPath(new URL("../public/samples/axiomordo-synthetic-source-a.pdf", import.meta.url)),
    fileURLToPath(new URL("../public/samples/axiomordo-synthetic-source-b.pdf", import.meta.url)),
  ]);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Process locally" }).click();
  const download = await Promise.race([
    downloadPromise,
    page.getByText(/\([A-Z_]+\)$/).waitFor().then(async () => {
      throw new Error(`AO-PDF workflow failed: ${await page.getByText(/\([A-Z_]+\)$/).textContent()}`);
    }),
  ]);
  const outputPath = await download.path();
  assert.ok(outputPath);
  const output = await PDFDocument.load(await readFile(outputPath));

  assert.equal(output.getPageCount(), 2);
  assert.deepEqual(transmittedMethods, []);
  await page.close();
});

test("pre-rendered company page connects the founder and current offers", async () => {
  const html = await readFile(
    new URL("../public/architecture-v2/routes/company/about.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /Phillip Inzaghi/);
  assert.match(html, /company\/17179868\/officers/);
  assert.match(html, /meridencompliance\.com\/shop/);
  assert.match(html, /https:\/\/gate-zero\.tech\//);
  assert.match(html, /\/signal/);
  assert.doesNotMatch(html, /seeking venture funding/i);
  assert.doesNotMatch(html, /Venture%20funding%20enquiry/);
});

test("the homepage links the public Document Assurance trial without promoting Pro", async () => {
  const page = await browser.newPage();
  try {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(baseUrl);
    assert.equal(await page.getByRole("link", { name: "Explore sample report designs", exact: true }).getAttribute("href"), "/da/");
    assert.equal(await page.getByRole("link", { name: "Document Assurance (design gallery)", exact: true }).getAttribute("href"), "/da/");
    assert.equal(await page.locator('a[href^="/da"]').count(), 2);
    assert.deepEqual(errors, []);
    const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
    assert.equal(config.framework, "vite");
    assert.equal(config.outputDirectory, "dist");
    const trial = publicProjectRoute();
    const publicPaths = new RegExp(trial.src);
    assert.deepEqual(trial.has, [{ type: "host", value: "www.axiomordo.com" }]);
    for (const source of ["/da", "/da/", "/da/basic/report"]) {
      assert.equal(source.replace(publicPaths, trial.dest), "https://da-trial-public-264218818430.europe-west2.run.app" + source);
      assert.deepEqual(config.rewrites.find((entry) => entry.source === source),
        { source, destination: "/da-trial-unavailable.html", statusCode: 503 });
    }
    assert.equal(publicPaths.test("/da/workspace/"), false);
    assert.equal(config.rewrites.find((entry) => entry.source === "/da/workspace/")?.destination, "/da-workspace-status.html");
    assert.equal(config.rewrites.find((entry) => entry.source === "/da/:path*")?.statusCode, 404);
    assert.ok(config.redirects.some((entry) => entry.source === "/da/workspace" && entry.destination === "/da/workspace/"));
    assert.ok(config.redirects.some((entry) => entry.source === "/docassurance" && entry.destination === "/da"));
  } finally {
    await page.close();
  }
});

test('built homepage works with keyboard, labels its sample and fits mobile widths', async () => {
  await withBuiltHomepage(async origin => {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      try {
        await page.goto(origin, { waitUntil: 'networkidle' });
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px overflow`);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('a[href^="/da"]').count(), 2);
        assert.equal(await page.locator('a[href="/da/"]').count(), 2);
        assert.doesNotMatch(await page.locator('main').innerText(), /Reserved for|space stays empty/);
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Skip to main content');
        await page.waitForFunction(() => document.querySelector('a[href="#main"]').getBoundingClientRect().top >= 0);
        const skipBox = await page.locator('a[href="#main"]').boundingBox();
        assert.ok(skipBox.y >= 0, 'skip link is visible on focus');
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
        await page.goto(origin, { waitUntil: 'networkidle' });
        let reachedSample = false;
        const seen = new Set();
        const linkCount = await page.locator('a:visible').count();
        for (let i = 0; i < linkCount + 2; i++) {
          await page.keyboard.press('Tab');
          const focus = await page.evaluate(() => {
            const el = document.activeElement;
            const style = getComputedStyle(el);
            const after = getComputedStyle(el, '::after');
            return { href: el.getAttribute('href'), outline: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0 || after.outlineStyle !== 'none' && parseFloat(after.outlineWidth) > 0 };
          });
          if (!focus.href) continue;
          assert.ok(focus.outline, `visible keyboard focus: ${focus.href}`);
          seen.add(focus.href);
          if (focus.href === '/signal/sample-report.html') reachedSample = true;
        }
        assert.ok(reachedSample, 'sample link is keyboard reachable');
        assert.ok(seen.has('/signal/website-checker') && seen.has('/signal#services'), 'audit action is keyboard reachable');
        assert.ok(seen.has('/contact'), 'contact is keyboard reachable');
        await page.locator('a[href="/signal/sample-report.html"]').focus();
        await page.keyboard.press('Enter');
        await page.waitForURL('**/signal/sample-report.html');
        assert.match(await page.locator('body').innerText(), /fictional/i);
        assert.deepEqual(errors, [], 'no runtime or hydration errors');
      } finally { await page.close(); }
    }
  });
});
