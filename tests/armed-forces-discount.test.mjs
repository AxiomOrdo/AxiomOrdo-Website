import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const terms = '/armed-forces-discount.html';

test('central Armed Forces offer describes scope and private claims', () => {
  const page = read('public' + terms);
  assert.match(page, /10% Armed Forces discount/);
  const eligibility = page.match(/<p class="lead">([^<]+)<\/p>/i)?.[1] ?? '';
  for (const group of [
    'UK Armed Forces serving personnel',
    'veterans',
    'military families',
    'HM Armed Forces Veteran Card holders',
    'veteran-owned businesses'
  ]) assert.ok(eligibility.toLowerCase().includes(group.toLowerCase()), 'Missing eligible group: ' + group);
  assert.ok(page.includes('href="/signal"'));
  assert.ok(page.includes('href="https://www.meridencompliance.com/shop"'));
  assert.match(page, /href="mailto:sales@axiomordo\.com\?subject=Armed%20Forces%20discount">Email us before paying/);
  assert.match(page, /confirm eligibility privately/);
  assert.match(page, /don’t send a service number/);
  assert.doesNotMatch(page, /charities|donation|match every pound/i);
  assert.doesNotMatch(page, /Gate Zero|Covenant (?:signatory|logo)|Employer Recognition/);
});

test('parent homepage and localized Signal landing and pricing link to the discount', () => {
  // The homepage link is authored in src/homepage/content.ts and rendered
  // into index.html by scripts/prerender-homepage.mjs; App.tsx only holds the
  // client-side group pages, so the rendered homepage is the file to check.
  const parent = read('index.html');
  assert.ok(parent.includes('href="' + terms + '"'));
  for (const base of ['public/signal/', 'public/signal/es/']) {
    const page = read(base + 'index.html');
    const hero = page.indexOf('data-armed-forces-discount>');
    const price = page.indexOf('data-armed-forces-discount>', hero + 1);
    assert.ok(hero > page.indexOf('<h1') && hero < page.indexOf('class="hero-grid"'));
    assert.ok(price > page.indexOf('id="services"') && price < page.indexOf('class="grid"'));
    assert.equal(page.split('href="' + terms + '"').length - 1, 2);
    assert.doesNotMatch(page, /armed-forces-covenant/);
  }
});
