import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { documents } from "../scripts/site-content/index.mjs";

const root = process.cwd();
const config = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
execFileSync(process.execPath, ["scripts/prerender-architecture.mjs"], { cwd: root, stdio: "pipe" });

const outputFor = (route) => join(root, "public", "architecture-v2", "routes", `${route.replace(/\/$/, "").slice(1)}.html`);

function resolveInternalRoute(href) {
  const path = href.split("#")[0];
  if (!path || path === "/") return true;
  // AO-PDF is a separate Next static export built by npm run build:aopdf.
  if (path.startsWith("/ao-pdf")) {
    const matched = config.rewrites.some((rule) => {
      if (rule.source === path) return true;
      if (rule.source.includes(":path*") && path.startsWith(rule.source.split("/:path*")[0])) return true;
      if (rule.source.includes(":slug") && path.startsWith(rule.source.split(":slug")[0])) return true;
      return false;
    });
    if (matched) return true;
  }
  const direct = join(root, "public", path);
  if (existsSync(direct) && statSync(direct).isFile()) return true;
  if (existsSync(join(direct, "index.html"))) return true;
  if (existsSync(outputFor(path))) return true;
  return false;
}

test("every authored page is rendered with its real content, not fallback copy", () => {
  assert.ok(Object.keys(documents).length >= 18, "priority pages are authored");
  for (const [route, doc] of Object.entries(documents)) {
    const file = outputFor(route);
    assert.ok(existsSync(file), `${route}: generated page`);
    const html = readFileSync(file, "utf8");
    const start = html.indexOf('<article class="doc"');
    const article = html.slice(start, html.indexOf("</article>", start) + 10);
    assert.ok(html.includes(`<h1 id="title">${doc.title.replace(/&/g, "&amp;")}</h1>`), `${route}: exact h1`);
    assert.ok(html.includes(`<link rel="canonical" href="https://www.axiomordo.com${route}" />`), `${route}: canonical`);
    assert.ok(!article.includes("Route scope"), `${route}: no route-scope placeholder`);
    assert.ok(!article.includes("Page framework"), `${route}: no generic page framework`);
    assert.ok(html.includes(`<span>Owner: ${doc.owner}</span>`), `${route}: owner`);
    assert.ok(html.includes(`<span>Last reviewed: ${doc.updated}</span>`), `${route}: review date`);
    assert.ok(html.includes(`<span>Scope: ${doc.scope}</span>`), `${route}: scope`);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route}: one h1`);
    for (const section of doc.sections) {
      const heading = section.heading.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      assert.equal((article.match(new RegExp(`<h2>${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</h2>`, "g")) ?? []).length, 1, `${route}: ${section.heading}`);
    }
    assert.ok(article.includes('class="doc-related"'), `${route}: related routes`);
    // Authored inline links are rendered and nothing executable is emitted.
    assert.ok(!article.includes("<script"), `${route}: no script in authored content`);
    assert.ok(!article.includes("[published") && !article.includes("](/"), `${route}: markdown links resolved`);
  }
});

test("authored page links resolve to a public route or an established external host", () => {
  for (const [route, doc] of Object.entries(documents)) {
    const html = readFileSync(outputFor(route), "utf8");
    const article = html.slice(html.indexOf('<article class="doc"'), html.indexOf("</article>") + 10);
    for (const [, href] of article.matchAll(/href="([^"]+)"/g)) {
      if (href.startsWith("mailto:") || href.startsWith("https://") || href.startsWith("http://")) continue;
      assert.ok(href.startsWith("/"), `${route}: relative link ${href}`);
      assert.ok(resolveInternalRoute(href), `${route}: unresolved internal link ${href}`);
    }
  }
});

test("the empty resource sections are retired from the sitemap and permanently redirected", () => {
  const sitemap = readFileSync(join(root, "public", "sitemap.xml"), "utf8");
  for (const slug of ["regulatory-briefings", "research", "documentation", "glossary"]) {
    const path = `/resources/${slug}`;
    assert.ok(!sitemap.includes(`https://www.axiomordo.com${path}</loc>`), `${path}: not in sitemap`);
    for (const suffix of ["", "/"]) {
      const redirect = config.redirects.find((rule) => rule.source === path + suffix && !rule.has);
      assert.equal(redirect?.destination, "/resources", `${path}${suffix}: redirect`);
      assert.equal(redirect?.permanent, true, `${path}${suffix}: permanent`);
    }
  }
});

test("the resources hub lists only published items with dates and authors", () => {
  const html = readFileSync(outputFor("/resources"), "utf8");
  for (const required of ["2 December 2026", "4 August 2026", "6 August 2026", "Phillip Inzaghi", "Ordo Signal"]) {
    assert.ok(html.includes(required), required);
  }
  assert.ok(html.includes("What is not published"), "the retired sections are explained");
});

test("trust pages state the certifications and tests that are not held", () => {
  const security = readFileSync(outputFor("/trust/security"), "utf8");
  for (const statement of ["ISO/IEC 27001", "SOC 2", "penetration test", "no security SLA"]) {
    assert.ok(security.includes(statement), statement);
  }
  const data = readFileSync(outputFor("/trust/data-handling"), "utf8");
  assert.ok(data.includes("Known gaps"), "data handling records its gaps");
  assert.ok(data.includes("has not been separately published"), "free-check retention gap is stated");
});

test("Signal disclosures distinguish founder review from automatic delivery and score from coverage", () => {
  const methodology = readFileSync(outputFor("/company/methodology"), "utf8");
  const authority = readFileSync(outputFor("/company/authority-policy"), "utf8");
  const governance = readFileSync(outputFor("/trust/ai-governance"), "utf8");
  for (const page of [methodology, authority, governance]) {
    assert.doesNotMatch(page, /operator review[^.]*before delivery|reviewed by an operator before delivery/i);
    assert.match(page, /currently reviews every Ordo Signal report/);
  }
  assert.match(methodology, /verified evidence covering at least 60% of the rubric weight/);
  assert.match(methodology, /not a minimum score/);
  assert.match(methodology, /delivery does not wait for operator approval/i);
  const data = readFileSync(outputFor("/trust/data-handling"), "utf8");
  assert.match(data, /Google sign-in account data/);
  assert.match(data, /verified email address/);
  const providers = readFileSync(outputFor("/trust/subprocessors"), "utf8");
  for (const provider of ["Google", "Stripe", "Resend"]) assert.ok(providers.includes(provider));
});
