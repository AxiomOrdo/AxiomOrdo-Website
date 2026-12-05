import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

// Match complete URL tokens, not substrings of a different destination.
const urlsIn = (text) => new Set(text.match(/https?:\/\/[^\s\"'<>]+/g) ?? []);

const unpromotedBrands = ['verilog', 'emissary', 'sentinel', 'carbonledger', 'fuelpath', 'goldenthread', 'clearmark'];

test('homepage HTML serves Organization and FAQ structured data matching visible copy', () => {
  const html = read('index.html');
  assert.match(html, /"@type": "Organization"/);
  assert.match(html, /"name": "AxiomOrdo Ltd"/);
  assert.match(html, /"url": "https:\/\/www\.axiomordo\.com\/"/);
  assert.match(html, /"logo": "https:\/\/www\.axiomordo\.com\/images\/axiomordo-logo\.png"/);
  assert.match(html, /"@type": "FAQPage"/);
  assert.match(html, /What can you buy from AxiomOrdo today\?/);
  assert.match(html, /Who runs AxiomOrdo, and how can I verify it\?/);
  // Visible question headings must carry the same wording as the schema.
  assert.match(html, /<h2 id="fallback-available">What can you buy from AxiomOrdo today\?<\/h2>/);
  assert.match(html, /<h2 id="fallback-who-runs">Who runs AxiomOrdo, and how can I verify it\?<\/h2>/);
});

test('homepage promotes Meriden first and Gate Zero as a pilot, with no coming-soon promotion', () => {
  const source = read('src/App.tsx');
  assert.ok(urlsIn(source).has('https://www.meridencompliance.com/shop'));
  assert.ok(source.includes('href="/armed-forces-discount.html"'));
  assert.ok(source.includes('british-veteran-owned-white.png'));
  assert.ok(urlsIn(source).has('https://gate-zero.tech/'));
  for (const banned of [
    'In development',
    'Register interest',
    'Placeholder hub ready',
    'seeking venture funding',
    'Try Document Assurance',
    'Nine specialist platforms',
    'Nine platforms. Each one built',
  ]) {
    assert.ok(!source.includes(banned), `Homepage source must not contain: ${banned}`);
  }
  const fallback = read('index.html');
  for (const banned of ['seeking venture funding', 'Try Document Assurance', 'Nine specialist platforms']) {
    assert.ok(!fallback.includes(banned), `Fallback HTML must not contain: ${banned}`);
  }
});

test('unready concept brands are removed from sitemap promotion but their routes stay generated', () => {
  const sitemap = read('public/sitemap.xml');
  const platformsSitemap = read('public/sitemaps/platforms.xml');
  for (const slug of unpromotedBrands) {
    assert.ok(!sitemap.includes(`https://www.axiomordo.com/${slug}</loc>`), `${slug} must not be in the generated sitemap`);
    assert.ok(!platformsSitemap.includes(`https://www.axiomordo.com/${slug}</loc>`), `${slug} must not be in platforms.xml`);
  }
  // Prerender still generates the pages so direct links keep working.
  const prerender = read('scripts/prerender-architecture.mjs');
  assert.match(prerender, /unpromotedRoutes/);
  for (const slug of unpromotedBrands) {
    assert.ok(prerender.includes(`"/${slug}"`), `${slug} route must remain defined for direct access`);
  }
  // Substantive homepage change is recorded with a lastmod.
  assert.match(sitemap, /<loc>https:\/\/www\.axiomordo\.com\/<\/loc><lastmod>2026-12-05<\/lastmod>/);
});

test('architecture template navigation and footer promote only current offers', () => {
  const template = read('public/architecture-v2/index.html');
  assert.ok(urlsIn(template).has('https://www.meridencompliance.com/shop'));
  assert.ok(urlsIn(template).has('https://gate-zero.tech/'));
  assert.ok(template.includes('ICO registration ZC216112'));
  assert.ok(!template.includes('href="/sentinel"'));
  assert.ok(!template.includes('href="/clearmark"'));
  assert.ok(!template.includes('not yet published'));
});

test('llms.txt summarises current offers with canonical destinations', () => {
  const path = new URL('../public/llms.txt', import.meta.url);
  assert.ok(existsSync(path), 'public/llms.txt should exist');
  const llms = readFileSync(path, 'utf8');
  assert.match(llms, /meridencompliance\.com\/shop/);
  assert.match(llms, /gate-zero\.tech/);
  assert.match(llms, /axiomordo\.com\/signal/);
  assert.doesNotMatch(llms, /coming soon/i);
});

test('E02 hybrid: graphite header, paper homepage, one dark Gate Zero panel, no homepage motion', () => {
  const source = read('src/App.tsx');
  const home = source.slice(source.indexOf('function AxiomOrdoHome()'), source.indexOf('// App Router'));
  // No motion-dependent visibility on the homepage (other pages out of scope).
  assert.ok(!home.includes('motion-fade'), 'homepage must not use motion-fade');
  assert.ok(!home.includes('motion-drift'), 'homepage must not use motion-drift');
  // Meriden paper body with deep-ocean ink and shield navy/gold accents.
  assert.ok(home.includes('#F6F3EB'), 'paper background');
  assert.ok(home.includes('#102638'), 'deep-ocean ink');
  assert.ok(home.includes('#19364D'), 'shield navy');
  assert.ok(home.includes('#C6A460'), 'shield gold accent rule');
  // Exactly one dark Gate Zero panel (carbon) inside the paper body.
  assert.ok(home.includes('#0B0F18'), 'Gate Zero carbon panel');
  assert.ok(home.includes('#62BBFF'), 'Gate Zero evidence blue');
  assert.equal((home.match(/background: "#0B0F18"/g) || []).length, 1, 'only the Gate Zero panel uses the carbon background');
  // Graphite group header.
  const nav = source.slice(source.indexOf('function GroupNav()'), source.indexOf('function GroupFooter'));
  assert.ok(nav.includes('bg-[#050810]'), 'graphite header background');
  assert.ok(nav.includes('focus-visible:outline'), 'visible focus in header navigation');
  // Bounded self-audit proof line, mirrored in the crawlable fallback.
  assert.ok(home.includes('99 URLs attempted, 91 distinct pages assessed'));
  assert.ok(read('index.html').includes('99 URLs attempted, 91 distinct pages assessed'));
});
