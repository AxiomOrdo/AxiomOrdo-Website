import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activateSignalPage } from '../scripts/activate-signal-portal.mjs';
const html = readFileSync(new URL('../public/signal/index.html', import.meta.url), 'utf8');

test('unconfigured Signal leads with an example, not a non-functional grade form', () => {
  assert.match(html, /How easy is it to find your website\?/);
  assert.match(html, /See an example report/);
  assert.match(html, /Bookings and online payments are not open yet/);
  assert.doesNotMatch(html, /<form|<input|Get my free grade|View the £197 audit/);
  assert.match(html, /Example grade<\/span>\s*<span class="grade">B<\/span>\s*<p>Illustrative result/);
  assert.equal(activateSignalPage(html, ''), html);
});

test('preserves logo, sample, navigation, canonical, contact and privacy', () => {
  for (const path of ['/signal/ordo-signal.jpg', '/signal/sample-report.html', '#main', '#services', 'https://www.axiomordo.com/signal', 'mailto:sales@axiomordo.com', '/legal/privacy']) {
    assert.ok(html.includes(path), path);
  }
  assert.match(html, /type="application\/ld\+json" data-breadcrumbs/);
});

test('keeps the pre-existing opt-in portal hook, with no default activation', () => {
  const source = activateSignalPage(html, 'https://signal.axiomordo.com');
  assert.match(source, /href="https:\/\/signal.axiomordo.com\/"[^>]*>Check a website for free/);
  assert.match(source, /What your grade means/);
  assert.doesNotMatch(source, /Bookings and online payments are not open yet/);
  assert.throws(() => activateSignalPage(html, 'https://unrelated.example'), /verified HTTPS Signal origin/);
});

test('mobile panel order, narrow layout, focus and reduced motion have explicit rules', () => {
  assert.ok(html.indexOf('class="instrument"') < html.indexOf('class="sample"'));
  assert.match(html, /@media\(max-width:42rem\)\{\.hero-grid\{grid-template-columns:minmax\(0,1fr\)/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /prefers-reduced-motion:reduce/);
});
