// Initial-HTML checks for the AxiomOrdo homepage. They replace the tests that
// required the Meriden-first design and the ownership FAQ.
//
// They read index.html as served, with JavaScript disabled in Chromium:
//   node scripts/prerender-homepage.mjs && node --test tests/
//
// Several assertions pin the current state of a status gate. When a gate is
// opened in src/homepage/content.ts, change the matching assertion in the same
// commit, so a gate can never open by accident.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import playwright from "../apps/aopdf/node_modules/playwright/index.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const head = html.slice(0, html.indexOf("<body"));
const body = html.slice(html.indexOf('<div id="root">'), html.indexOf("<!--/root"));

// Parse with the browser HTML parser; never approximate entity decoding or tag stripping.
const browser = await playwright.chromium.launch();
let snapshot;
try {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.route('**/*', route => route.abort());
  const page = await context.newPage();
  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  snapshot = await page.evaluate(() => {
    const text = element => element.innerText.replace(/\s+/g, ' ').trim();
    return {
      text: text(document.querySelector('#root')),
      footer: text(document.querySelector('footer')),
      headings: [...document.querySelectorAll('h1')].map(text),
      links: [...document.querySelectorAll('#root a')].map(a => ({
        href: a.getAttribute('href') ?? '', tool: a.dataset.tool,
        placement: a.dataset.placement, label: text(a),
      })),
    };
  });
} finally { await browser.close(); }
const { links, text } = snapshot;
const attr = (attrs, name) => (new RegExp(`${name}="([^"]*)"`).exec(attrs) || [])[1];
const AO = "";
const MERIDEN = "https://www.meridencompliance.com";

test("the page is in the initial HTML, with crawlable links", () => {
  assert.ok(links.length >= 25, `expected the full set of links, found ${links.length}`);
  for (const l of links) {
    assert.ok(l.href, `link "${l.label}" has no href`);
    assert.ok(l.label, `link to ${l.href} has no text`);
    assert.ok(new Set(["https:", "http:", "mailto:"]).has(new URL(l.href, "https://www.axiomordo.com").protocol), `link "${l.label}" is not a real destination`);
  }
});

test("one h1 carries the group promise, and it is not a Meriden hero", () => {
  const h1 = snapshot.headings;
  assert.equal(h1.length, 1);
  assert.equal(h1[0], "Audits and document tools that show their working.");
  assert.doesNotMatch(h1[0], /meriden|maritime/i);
});

test("the hierarchy runs: Signal action, tools index, product proof, group brands, articles", () => {
  const order = [">Check your website for free<", 'id="tools"', 'id="signal-report"', 'id="group"', 'id="articles"'].map(
    (marker) => body.indexOf(marker),
  );
  assert.ok(order.every((i) => i !== -1), `a section is missing: ${order}`);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test("the Signal action says what happens next and is never a purchase button", () => {
  assert.match(text, /Website readiness audits from £297/);
  const actions = links.filter((l) => l.label === "Check your website for free");
  assert.equal(actions.length, 1, "the static page is the control arm: one Signal action, in the first screen");
  assert.equal(actions[0].href, `${AO}/signal/website-checker`);
  assert.equal(actions[0].placement, "hero");
  assert.match(text, /Sign in with Google to check up to 50 public pages\./);
  assert.doesNotMatch(text, /\bbuy now\b|\bpay now\b|\badd to (basket|cart)\b/i);
});

test("four tools are visible, each labelled by its job and its status", () => {
  for (const name of ["Ordo Signal", "ExhibitKit", "AO-PDF", "Document Assurance"]) {
    assert.ok(body.includes(`>${name}</h3>`), `${name} is missing from the tools index`);
  }
  const inIndex = (tool) => links.filter((l) => l.tool === tool && l.placement === "tools-index");

  const [signalLink] = inIndex("ordo-signal");
  assert.equal(signalLink.href, `${AO}/signal`);
  assert.equal(signalLink.label, "Audit how search engines and AI tools read your website");

  // Gate closed: product page only, no working-builder promise.
  const [exhibitKit] = inIndex("exhibitkit");
  assert.equal(exhibitKit.href, `${MERIDEN}/exhibitkit`);
  assert.match(exhibitKit.label, /^See how ExhibitKit /);
  assert.ok(!links.some((l) => /\/exhibitkit\/builder/.test(l.href)), "the builder must not be linked yet");
  assert.match(text, /Product page only/);

  // Gate passed for this draft: the established page, labelled only with confirmed jobs.
  const [aoPdf] = inIndex("ao-pdf");
  assert.equal(aoPdf.href, `${AO}/ao-pdf/`);
  assert.equal(aoPdf.label, "Merge and split PDFs in your browser, with no upload");

  // The public gallery is live; the closed Pro workspace is not promoted.
  const [trial] = inIndex("document-assurance");
  assert.equal(trial?.href, `${AO}/da/`);
  assert.equal(trial?.label, "Explore sample report designs");
  const trialLinks = links.filter((l) => l.href === `${AO}/da/`);
  assert.equal(trialLinks.length, 2, "Trial card and footer must link the same URL");
  assert.ok(trialLinks.some((l) => l.label === "Document Assurance (design gallery)"));
  assert.ok(!links.some((l) => /\/da\/(work|log|checkout)/.test(l.href)));
  assert.doesNotMatch(text, /Document Assurance \(unavailable\)/i);
});

test("every anchor is descriptive", () => {
  const generic = /^(learn more|read more|find out more|click here|here|more|open route)$/i;
  for (const l of links) assert.doesNotMatch(l.label, generic, `generic anchor to ${l.href}`);
});

test("the proof labels the fictional sample and has no reserved panel", () => {
  assert.doesNotMatch(text, /Reserved for|space stays empty/);
  assert.match(text, /Sample report — fictional business/);
  assert.match(text, /not a Meriden Compliance audit or a customer result/);
  assert.ok(links.some(l => l.href === "/signal/sample-report.html"));
  assert.doesNotMatch(text, /northstar-compliance/i, "the fictional sample must not appear as a result");
  assert.match(text, /99 URLs attempted, 91 distinct pages assessed/);
});

test("group brands are linked to their own sites, not sold here", () => {
  assert.ok(links.some((l) => l.href === `${MERIDEN}/` && /Meriden Compliance/.test(l.label)));
  assert.ok(links.some((l) => l.href === "https://gate-zero.tech/" && /pilot/.test(l.label)));
  assert.doesNotMatch(text, /Core 25|Full 63/, "Meriden products belong on the Meriden site");
  assert.ok(!links.some((l) => /\/shop\b/.test(l.href)), "the homepage is not a second shop");
});

test("existing article URLs are preserved, with the title as the anchor", () => {
  const preserved = {
    [`${AO}/signal/fire-risk-assessment-five-employee-rule.html`]:
      "Is the old five-employee rule still on your fire safety website?",
    [`${MERIDEN}/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved`]:
      "Why Work Should Not Start Just Because the Permit Is Approved",
    [`${MERIDEN}/insights/maritime-qhse/false-assurance-maritime-compliance`]:
      "False Assurance in Maritime Compliance: When Good Records Hide Poor Control",
    [`${MERIDEN}/insights/maritime-ai/why-ai-policies-fail`]:
      "AI Governance in Maritime: How to Control AI-Supported Work Through Your Safety Management System",
  };
  for (const [href, title] of Object.entries(preserved)) {
    assert.ok(links.some((l) => l.href === href && l.label === title), `missing or relabelled: ${href}`);
  }
});

test("company identity is in the footer and the ownership FAQ is gone", () => {
  const footer = body.slice(body.indexOf("<footer"));
  assert.match(snapshot.footer, /company number 17179868/);
  assert.ok(footer.includes(`href="${AO}/legal/ico-registration/"`));
  assert.match(snapshot.footer, /ICO registration ZC216112/);
  assert.ok(footer.includes(`href="${AO}/company/about"`));
  assert.doesNotMatch(text, /Who runs AxiomOrdo|What can you buy from AxiomOrdo today/);
});

test("head: canonical kept, Organization schema kept, FAQ schema removed", () => {
  assert.ok(head.includes('<link rel="canonical" href="https://www.axiomordo.com/" />'));
  assert.match(head, /"@type": "Organization"/);
  assert.match(head, /"name": "AxiomOrdo Ltd"/);
  assert.doesNotMatch(html, /FAQPage/);
  const description = attr((/<meta name="description"([^>]*)>/.exec(head) || [])[1] ?? "", "content") ?? "";
  assert.ok(
    description.length >= 50 && description.length <= 165,
    `meta description is ${description.length} characters; keep it between 50 and 165`,
  );
});

test("no tracking, tag manager or session recording is added", () => {
  assert.doesNotMatch(html, /posthog|clarity\.ms|googletagmanager|google-analytics|gtag\(|hotjar|fbq\(/i);
});
