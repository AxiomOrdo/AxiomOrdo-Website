import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const terms = '/armed-forces-discount.html';

test('central Armed Forces offer describes scope, private claims and conditional pound-for-pound giving', () => {
  const page = read('public' + terms);
  assert.match(page, /10% Armed Forces discount/);
  assert.match(page, /serving personnel and veterans of the UK Armed Forces, and veteran-owned businesses/i);
  assert.ok(page.includes('href="/signal"'));
  assert.ok(page.includes('href="https://www.meridencompliance.com/shop"'));
  assert.match(page, /href="mailto:sales@axiomordo\.com\?subject=Armed%20Forces%20discount">Email us before paying/);
  assert.match(page, /confirm eligibility privately/);
  assert.match(page, /don’t send a service number/);
  assert.match(page, /Once AxiomOrdo is operating at a profit, we’ll match every pound saved/);
  assert.doesNotMatch(page, /Gate Zero|Covenant (?:signatory|logo)|Employer Recognition/);
});

test('parent homepage and localized Signal landing and pricing link to the discount', () => {
  const parent = read('src/App.tsx');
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
