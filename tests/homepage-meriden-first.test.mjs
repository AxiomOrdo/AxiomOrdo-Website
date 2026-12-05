import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

// Match complete URL tokens, not substrings of a different destination.
const urlsIn = (text) => new Set(text.match(/https?:\/\/[^\s\"'<>]+/g) ?? []);

const unpromotedBrands = ['verilog', 'emissary', 'sentinel', 'carbonledger', 'fuelpath', 'goldenthread', 'clearmark'];

// Homepage design assertions moved to homepage-conversion.test.mjs.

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
