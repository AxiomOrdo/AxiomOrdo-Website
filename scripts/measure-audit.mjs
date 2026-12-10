#!/usr/bin/env node
/**
 * measure-audit.mjs — reproduce the Ordo Signal baseline ratios against a
 * local `dist/` build.
 *
 * Audit: os-769b77a67413, 09 Dec 2026, rubric v2.1.0 (AxiomOrdo website
 * readiness report). One rule per finding 01–07. The audit's counters are not
 * published, so each rule states where this counter is stricter or looser
 * than theirs; the numbers produced here are the ones to quote.
 *
 *   node scripts/measure-audit.mjs [--dist dist]
 *       [--ledger seo/audit-ledger-os-769b77a67413.tsv] [--json out.json]
 *
 * Needs only: dist/ (any static build), the audit's URL ledger, vercel.json
 * (for route → file hints) and the audit report's own route list. No network.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
function argValue(flag, fallback) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}
const distDir = path.resolve(argValue("--dist", "dist"));
const ledgerPath = path.resolve(
  argValue("--ledger", "seo/audit-ledger-os-769b77a67413.tsv"),
);
const jsonOut = argValue("--json", null);
const details = args.includes("--details");

if (!existsSync(distDir)) {
  console.error(`measure-audit: ${distDir} not found — run \`npm run build\` first.`);
  process.exit(1);
}

/* ---------------------------------------------------------------- ledger -- */
const ledger = readFileSync(ledgerPath, "utf8")
  .split("\n")
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => {
    const [url, http, html, h1, description] = l.split("\t");
    return { url, http, html, h1, description, assessed: description !== "Not assessed" };
  });
const assessed = ledger.filter((r) => r.assessed);

/* --------------------------------------------------- route → file mapping -- */
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
const hasHostCondition = (rule) => Array.isArray(rule.has) && rule.has.length > 0;
const sourceRegex = (source) => {
  const escaped = source.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/:path\*/g, "(.*)").replace(/:path/g, "([^/]+)");
  return new RegExp(`^${escaped}$`);
};
const expandDestination = (dest, match) => {
  const groups = match.slice(1).map((g) => g ?? "");
  return dest.replace(/:path\*/g, groups.join("/")).replace(/:path/g, groups[0] ?? "");
};
function localHints(pathname) {
  const hints = [];
  for (const rule of vercel.rewrites ?? []) {
    if (hasHostCondition(rule)) continue;
    const m = sourceRegex(rule.source).exec(pathname);
    if (m && !rule.destination.startsWith("http")) hints.push(expandDestination(rule.destination, m));
  }
  for (const rule of vercel.redirects ?? []) {
    if (hasHostCondition(rule)) continue;
    const m = sourceRegex(rule.source).exec(pathname);
    if (m && !rule.destination.startsWith("http")) hints.push(expandDestination(rule.destination, m));
  }
  return hints;
}
function candidatesFor(pathname) {
  const p = pathname.replace(/^\//, "").replace(/\/$/, "");
  const out = [];
  if (pathname === "/" || p === "") out.push("index.html");
  if (pathname.endsWith("/") && p) out.push(`${p}/index.html`);
  if (p) {
    if (/\.html?$/.test(p)) out.push(p); // URLs that already name the file
    out.push(`${p}.html`);
    out.push(`${p}/index.html`);
    out.push(`architecture-v2/routes/${p}.html`);
    out.push(`architecture-v2/routes/${p}/index.html`);
  }
  return out;
}
/**
 * Filesystem-first resolution: the repository's vercel.json has drifted from
 * the audited live state (e.g. insights article redirects exist in config but
 * the audit observed local 200s), so local hints and files win; the SPA shell
 * is the documented fallback, mirroring the framework's SPA behaviour.
 */
function resolveFile(url) {
  const pathname = new URL(url).pathname;
  const hints = localHints(pathname);
  const candidates = [...hints.flatMap((h) => candidatesFor(h)), ...candidatesFor(pathname)];
  for (const rel of candidates) {
    const abs = path.join(distDir, rel);
    if (existsSync(abs)) return { rel, via: hints.length && candidates.indexOf(rel) < candidatesFor(pathname).length ? "vercel-hint" : "filesystem" };
  }
  if (existsSync(path.join(distDir, "index.html"))) return { rel: "index.html", via: "spa-fallback" };
  return null;
}

/* ---------------------------------------------------------- html helpers -- */
const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
function visibleText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ").trim();
}
const stripTags = (s) => decodeEntities(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
function jsonLdBlocks(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      out.push(JSON.parse(m[1]));
    } catch {
      /* unparseable JSON-LD is ignored, as a crawler would */
    }
  }
  return out;
}
function walkJsonLd(node, visit) {
  if (Array.isArray(node)) return node.forEach((n) => walkJsonLd(n, visit));
  if (node && typeof node === "object") {
    visit(node);
    for (const v of Object.values(node)) walkJsonLd(v, visit);
  }
}

/* --------------------------------------------------------------- rules ---- */
/* Rule 01 — unqualified absolute claims.
 * Sentence must contain an absolute-promise term and no boundary qualifier.
 * Stricter than the audit's counter in two ways: (a) sentence granularity, a
 * page-level phrase hit counts once per sentence here, (b) the term list
 * includes policy-flavoured absolutes ("never", "zero") which the audit may
 * have excluded. Weaker in one way: a qualifier anywhere in the sentence
 * clears the whole sentence. */
const ABSOLUTE_TERMS = [
  /\bguaranteed?\b/i, /\b100\s?%/i, /\balways\b/i, /\bnever\b/i,
  /\bbest\b(?![- ]practice)/i, /\bfastest\b/i, /\beasiest\b/i, /\bsimplest\b/i,
  /\bseamless(ly)?\b/i, /\beffortless(ly)?\b/i, /\binstant(ly)?\b/i,
  /\bimmediately\b/i,
  /\bimmediate\s+(?:results?|access|delivery|deployments?|response|relief|value|returns?|fix(?:es)?|solutions?|benefits?)\b/i,
  /\bcompletely\b/i, /\btotally\b/i, /\bfully\b/i,
  /\bforever\b/i, /\bpermanent(ly)?\b/i, /\bunlimited\b/i,
  /\bzero\s+(risk|downtime|failures?|compromises?|exceptions?|breaches|latency)\b/i,
  /\bworld-class\b/i, /\bindustry-leading\b/i, /\bunrivalled\b/i,
  /\bunmatched\b/i, /\bbulletproof\b/i, /\bironclad\b/i, /\bfuture-proof\b/i,
  /\bturnkey\b/i, /\bno[- ]risk\b/i, /\bno doubt\b/i, /\bflawless(ly)?\b/i,
];
const BOUNDARY_QUALIFIER =
  /\b(up to|typically|usually|generally|wherever|depends?|subject to|for example|such as|in most|may|might|could|depending|as of|around|about|approximately|roughly|often|when|if|within|no longer|not yet|not always|pudo|puede|podría|requiere|hasta|depende|generalmente|normalmente|aproximadamente|cuando)\b/i;
/* A sentence that explicitly withholds a promise is the opposite of a claim
 * (e. "does not guarantee that a pilot succeeds"). Only the
 * guarantee/promise/assure family is treated this way; absolute statements
 * about our own behaviour ("never stores …") still count and must be reworded. */
const DISCLAIMER =
  /\b(?:does\s+not|do\s+not|not|without|no(?!\s+doubt))\b[^.]*\b(?:guarantee|promise|assur)\w*\b/i;
/* An explicitly negated absolute is a boundary, not a claim: the ~30 chars
 * before the term must not end in a governing not/no (e. "is not an
 * unlimited crawl"). */
function negatedAbsolute(sentence, index) {
  const prefix = sentence.slice(Math.max(0, index - 30), index);
  return /\b(?:not|n'?t|no|without)\b(?:\s+\w+){0,3}\s*$/.test(prefix);
}
/* Quoted material is not the site's own assertion: terms inside a quoted
 * span (sample reports quoting anti-patterns, for example) do not count. */
const quotedProbe = (sentence) => sentence.replace(/(^|\s)(['"])([^'"]{2,})\2(?=\s|$|[.,;:])/g, "$1 ");
function rule01(pages) {
  const hits = [];
  for (const page of pages) {
    const sentences = page.text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 15);
    for (const sentence of sentences) {
      const probe = quotedProbe(sentence);
      const termIndex = ABSOLUTE_TERMS.findIndex((re) => re.test(probe));
      if (termIndex < 0) continue;
      const term = ABSOLUTE_TERMS[termIndex];
      /* "permanent redirect" / "Permanent Redaction" are defined technical
       * vocabulary, not promises. */
      if (/permanent/.test(String(term)) && /\b(?:redirects?|redirected|redirecting|redactions?|redacting)\b/i.test(sentence)) continue;
      if (BOUNDARY_QUALIFIER.test(sentence)) continue;
      if (DISCLAIMER.test(sentence)) continue;
      const match = probe.match(term);
      if (match && negatedAbsolute(probe, match.index ?? 0)) continue;
      hits.push({ url: page.url, sentence: sentence.trim(), term: String(term) });
    }
  }
  const bySentence = new Map();
  for (const h of hits) {
    const key = h.sentence.replace(/\s+/g, " ").toLowerCase();
    const slot = bySentence.get(key) ?? { sentence: h.sentence, count: 0, pages: new Set() };
    slot.count += 1;
    slot.pages.add(h.url);
    bySentence.set(key, slot);
  }
  return { total: hits.length, distinct: bySentence.size, hits, bySentence: [...bySentence.values()].sort((a, b) => b.count - a.count) };
}

/* Rule 02 — authoritative source domains linked.
 * Distinct external hosts, with an explicit allowlist for "authoritative"
 * (regulators, standards bodies, governments). Stricter than a broad
 * "authoritative" reading (trade press, Wikipedia excluded); looser than the
 * audit only if they required the link to sit next to a claim — we count any
 * link anywhere in the page body. */
const AUTHORITATIVE_HOST = (host) =>
  /(^|\.)gov(\.[a-z]{2,})?$/i.test(host) ||
  /\.gov\.uk$/i.test(host) ||
  /\.mil$/i.test(host) ||
  [
    "iso.org", "unece.org", "nist.gov", "hse.gov.uk", "ico.org.uk",
    "opss.gov.uk", "un.org", "who.int", "oecd.org", "ilo.org", "imo.org",
    "europa.eu", "eur-lex.europa.eu", "companieshouse.gov.uk",
    "find-and-update.company-information.service.gov.uk",
  ].some((d) => host === d || host.endsWith(`.${d}`));
function rule02(pages) {
  const hosts = new Map();
  for (const page of pages) {
    for (const m of page.html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)) {
      let host;
      try {
        host = new URL(m[1]).hostname.toLowerCase();
      } catch {
        continue;
      }
      if (/(^|\.)axiomordo\.com$/.test(host)) continue;
      const slot = hosts.get(host) ?? { host, authoritative: AUTHORITATIVE_HOST(host), urls: new Set() };
      slot.urls.add(m[1]);
      hosts.set(host, slot);
    }
  }
  const all = [...hosts.values()].sort((a, b) => Number(b.authoritative) - Number(a.authoritative) || a.host.localeCompare(b.host));
  return { externalDomains: all.length, authoritative: all.filter((h) => h.authoritative), all };
}

/* Rule 03 — quantified-evidence density.
 * Every standalone number in visible text (incl. years, versions, prices)
 * per 1,000 whitespace words. Stricter than a "claim figure" reading of the
 * audit's token (which may count only numbers inside claims); the audit's
 * own corpus word count is the check on comparability. */
function rule03(pages) {
  let words = 0;
  let tokens = 0;
  for (const page of pages) {
    words += page.text.split(/\s+/).filter(Boolean).length;
    tokens += (page.text.match(/(?:£|\$|€)\s?\d[\d,.]*|\b\d[\d,.]*\s?%|\b\d[\d,.]*\b/g) ?? []).length;
  }
  return { words, tokens, per1000: words ? (tokens / words) * 1000 : 0 };
}

/* Rule 04 — question headings paired with a list or table.
 * h1–h3 ending in "?" whose section (up to the next heading of the same or
 * higher level) contains a ul/ol/table. Comparable to the audit; stricter if
 * they accepted any heading level, looser if they required the list directly
 * under the heading. */
function rule04(pages) {
  const qualifying = [];
  for (const page of pages) {
    const headings = [...page.html.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
      level: Number(m[1][1]),
      text: stripTags(m[2]),
      end: m.index + m[0].length,
      start: m.index,
    }));
    let ok = false;
    for (let i = 0; i < headings.length && !ok; i++) {
      const h = headings[i];
      if (!h.text.includes("?")) continue;
      const next = headings.slice(i + 1).find((n) => n.level <= h.level);
      const section = page.html.slice(h.end, next ? next.start : undefined);
      if (/<(ul|ol|table)\b/i.test(section)) ok = true;
    }
    if (ok) qualifying.push(page.url);
  }
  return { pages: qualifying.length, qualifying };
}

/* Rule 05 — dates exposed.
 * JSON-LD datePublished/dateModified/uploadDate/dateCreated, or a visible
 * full date (day + month + year, or ISO, or month + day + year). Stricter
 * than a bare-year reading (footer "© 2026" does not count); looser if the
 * audit required a *review* date specifically. */
const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";
const VISIBLE_DATE = new RegExp(`\\b(?:\\d{1,2}\\s+(?:${MONTHS})\\s+20\\d{2}|(?:${MONTHS})\\s+\\d{1,2},\\s*20\\d{2}|20\\d{2}-\\d{2}-\\d{2})\\b`, "i");
const DATE_KEYS = new Set(["datePublished", "dateModified", "uploadDate", "dateCreated"]);
function rule05(pages) {
  const withDate = [];
  const sources = { jsonld: [], visible: [] };
  for (const page of pages) {
    let has = false;
    for (const block of jsonLdBlocks(page.html)) {
      walkJsonLd(block, (node) => {
        for (const [k, v] of Object.entries(node)) {
          if (DATE_KEYS.has(k) && typeof v === "string" && v) has = true;
        }
      });
    }
    if (has) sources.jsonld.push(page.url);
    if (VISIBLE_DATE.test(page.text)) {
      sources.visible.push(page.url);
      has = true;
    }
    if (has) withDate.push(page.url);
  }
  return { pages: withDate.length, withDate, sources };
}

/* Rule 06 — public profiles that identify the same firm.
 * JSON-LD sameAs values plus links to known profile hosts (Companies House,
 * LinkedIn, X/Twitter, Facebook, Instagram, Crunchbase). Same strictness as
 * the audit's "1 profile" if they counted sameAs entries only; we also count
 * in-body profile links, which can only raise the number. */
const PROFILE_HOST = /(^|\.)(linkedin\.com|company-information\.service\.gov\.uk|companieshouse\.gov\.uk|x\.com|twitter\.com|facebook\.com|instagram\.com|crunchbase\.com)$/i;
function rule06(pages) {
  const profiles = new Set();
  for (const page of pages) {
    for (const block of jsonLdBlocks(page.html)) {
      walkJsonLd(block, (node) => {
        const sameAs = node.sameAs;
        for (const v of Array.isArray(sameAs) ? sameAs : sameAs ? [sameAs] : []) {
          if (typeof v === "string" && v.startsWith("http")) profiles.add(v);
        }
      });
    }
    for (const m of page.html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)) {
      try {
        if (PROFILE_HOST.test(new URL(m[1]).hostname)) profiles.add(m[1]);
      } catch {
        /* ignore */
      }
    }
  }
  return { count: profiles.size, profiles: [...profiles].sort() };
}

/* Rule 07 — knowledge surface linked from the homepage.
 * Homepage must link internally to /resources (the hub exists in the crawl). */
function rule07(homepage) {
  if (!homepage) return { linked: false, links: [] };
  const links = [...homepage.html.matchAll(/href=["'](\/resources[^"']*)["']/gi)].map((m) => m[1]);
  return { linked: links.length > 0, links };
}

/* ----------------------------------------------------------------- run ---- */
const resolved = assessed.map((row) => {
  const file = resolveFile(row.url);
  if (!file) return { ...row, file: null, html: "", text: "", via: "missing" };
  const html = readFileSync(path.join(distDir, file.rel), "utf8");
  return { ...row, file: file.rel, via: file.via, html, text: visibleText(html) };
});
const pages = resolved.filter((p) => p.html);
const missing = resolved.filter((p) => !p.html);
const homepage = pages.find((p) => new URL(p.url).pathname === "/");

const r01 = rule01(pages);
const r02 = rule02(pages);
const r03 = rule03(pages);
const r04 = rule04(pages);
const r05 = rule05(pages);
const r06 = rule06(pages);
const r07 = rule07(homepage);

const viaCounts = {};
for (const p of resolved) viaCounts[p.via] = (viaCounts[p.via] ?? 0) + 1;

const lines = [];
lines.push("Ordo Signal os-769b77a67413 · rubric v2.1.0 · local reproduction");
lines.push(`Scope: ${ledger.length} ledger URLs · ${assessed.length} assessed · resolved local HTML: ${pages.length} · ${JSON.stringify(viaCounts)}`);
lines.push("");
lines.push("| # | Finding (audit) | Audit value | Local value | Rule strictness vs audit |");
lines.push("| --- | --- | --- | --- | --- |");
lines.push(`| 01 | Unqualified absolute claims | 10 | ${r01.total} sentences (${r01.distinct} distinct) | Stricter: sentence-level count, policy absolutes ("never", "zero") included; looser: one qualifier clears the sentence |`);
lines.push(`| 02 | Authoritative source domains | 2 | ${r02.authoritative.length} (of ${r02.externalDomains} external domains linked) | Stricter: fixed allowlist (gov, standards, regulators); any page position accepted |`);
lines.push(`| 03 | Quantified-evidence density | 3.3 / 1,000 (154 tokens / 47,082 words) | ${r03.per1000.toFixed(1)} / 1,000 (${r03.tokens} tokens / ${r03.words} words) | Stricter: every number incl. years and versions; corpus is this build's visible text |`);
lines.push(`| 04 | Question headings with list/table | 11 / 104 | ${r04.pages} / ${pages.length} | Comparable: h1–h3 ending "?", section until next same/higher heading must hold ul/ol/table |`);
lines.push(`| 05 | Pages exposing a date | 35 / 104 | ${r05.pages} / ${pages.length} | Stricter: full dates only (JSON-LD or visible), bare years do not count |`);
lines.push(`| 06 | Public profiles identifying the firm | 1 | ${r06.count} | Same as audit if sameAs-only; we also count in-body profile links |`);
lines.push(`| 07 | Knowledge hub linked from homepage | not linked | ${r07.linked ? "linked" : "not linked"} | Exact: any internal href starting /resources on the homepage |`);

lines.push("");
lines.push("Details:");
lines.push(`  01 top unqualified sentences:`);
for (const s of r01.bySentence.slice(0, 12)) {
  lines.push(`    ×${s.count} (${s.pages.size} pages) ${s.sentence.slice(0, 140)}`);
}
lines.push(`  02 authoritative hosts: ${r02.authoritative.map((h) => `${h.host} (${h.urls.size} urls)`).join(", ") || "none"}`);
lines.push(`  02 all external hosts: ${r02.all.map((h) => h.host).join(", ")}`);
lines.push(`  04 qualifying pages: ${r04.qualifying.join(", ")}`);
lines.push(`  05 date pages: jsonld ${r05.sources.jsonld.length}, visible ${r05.sources.visible.length}, union ${r05.pages}`);
lines.push(`  06 profiles: ${r06.profiles.join(", ") || "none"}`);
lines.push(`  07 homepage /resources links: ${r07.links.join(", ") || "none"}`);
if (missing.length) lines.push(`  missing locally: ${missing.map((m) => m.url).join(", ")}`);

console.log(lines.join("\n"));

if (jsonOut) {
  writeFileSync(
    jsonOut,
    JSON.stringify(
      {
        audit: "os-769b77a67413",
        rubric: "2.1.0",
        scope: { ledger: ledger.length, assessed: assessed.length, resolved: pages.length, via: viaCounts },
        findings: {
          "01": { audit: 10, local: r01.total, distinct: r01.distinct, hits: r01.hits },
          "02": { audit: 2, local: r02.authoritative.length, externalDomains: r02.externalDomains, hosts: r02.all.map((h) => ({ host: h.host, authoritative: h.authoritative, urls: [...h.urls] })) },
          "03": { audit: { per1000: 3.3, tokens: 154, words: 47082 }, local: r03 },
          "04": { audit: { pages: 11, of: 104 }, local: { pages: r04.pages, of: pages.length, qualifying: r04.qualifying } },
          "05": { audit: { pages: 35, of: 104 }, local: { pages: r05.pages, of: pages.length, withDate: r05.withDate } },
          "06": { audit: 1, local: r06.count, profiles: r06.profiles },
          "07": { audit: false, local: r07.linked, links: r07.links },
        },
      },
      null,
      2,
    ),
  );
  console.log(`\nwrote ${jsonOut}`);
}
