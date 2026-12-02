import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activateSignalPage } from '../scripts/activate-signal-portal.mjs';
const html = readFileSync(new URL('../public/signal/index.html', import.meta.url), 'utf8');
const spanish = readFileSync(new URL('../public/signal/es/index.html', import.meta.url), 'utf8');

test('Signal leads with a free website grade and an illustrative example', () => {
  assert.match(html, /How easy is it to find your website\?/);
  assert.match(html, /See an example report/);
  assert.match(html, /Check a website for free/);
  assert.doesNotMatch(html, /<form|<input|Get my free grade|View the £197 audit/);
  assert.match(html, /Example grade<\/span>\s*<span class="grade">C <small>\(55–69\.9\)<\/small><\/span>\s*<p>Illustrative result/);
  assert.equal(activateSignalPage(html, ''), html);
});

test('preserves logo, sample, navigation, canonical, contact and privacy', () => {
  for (const path of ['/signal/ordo-signal.jpg', '/signal/sample-report.html', '#main', '#services', 'https://www.axiomordo.com/signal', 'mailto:sales@axiomordo.com', '/legal/privacy']) {
    assert.ok(html.includes(path), path);
  }
  assert.match(html, /type="application\/ld\+json" data-breadcrumbs/);
});

test('keeps the portal origin override and language choice', () => {
  const source = activateSignalPage(html, 'https://signal.axiomordo.com');
  assert.match(source, /href="https:\/\/signal\.axiomordo\.com\/\?lang=en"[^>]*>Check a website for free/);
  assert.match(source, /up to 10 working days/);
  assert.doesNotMatch(source, /Bookings and online payments are not open yet/);
  assert.throws(() => activateSignalPage(html, 'https://unrelated.example'), /verified HTTPS Signal origin/);
});

test('mobile panel order, narrow layout, focus and reduced motion have explicit rules', () => {
  assert.ok(html.indexOf('class="instrument"') < html.indexOf('class="sample"'));
  assert.match(html, /@media\(max-width:42rem\)\{\.hero-grid\{grid-template-columns:minmax\(0,1fr\)/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /prefers-reduced-motion:reduce/);
});

for (const [language, page, tiers, terms] of [
  ['English', html, [
    ['Small Site', '£197', 'Up to 10 public pages and 2 manually reviewed templates'],
    ['Business', '£297', 'Up to 50 public pages and 3 manually reviewed templates'],
    ['Ecommerce', '£497', 'Up to 500 public pages and 5 manually reviewed templates'],
  ], [/up to 50 distinct public pages/i, /evidence behind your grade/i, /English or Spanish/, /up to 10 working days/,
    /£50 per additional template/, /fixed quote names each additional template before checkout/,
    /plus applicable tax/]],
  ['Spanish', spanish, [
    ['Sitio pequeño', '197 £', 'Hasta 10 páginas públicas y 2 plantillas revisadas manualmente'],
    ['Empresa', '297 £', 'Hasta 50 páginas públicas y 3 plantillas revisadas manualmente'],
    ['Comercio electrónico', '497 £', 'Hasta 500 páginas públicas y 5 plantillas revisadas manualmente'],
  ], [/hasta 50 páginas públicas distintas/i, /C <small>\(55–69,9\)/, /pruebas que respaldan tu calificación/, /inglés o español/, /hasta 10 días laborables/,
    /50 £ por cada plantilla adicional/, /presupuesto a precio fijo identifica cada plantilla adicional antes del pago/,
    /más los impuestos aplicables/]],
]) {
  test(`${language} report pricing pairs each fee with its review scope and quotes extras before checkout`, () => {
    const cards = Array.from(page.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g), match => match[1]);
    for (const [name, price, scope] of tiers) {
      const card = cards.find(content => content.includes(`<h3>${name}</h3>`));
      assert.ok(card, name);
      assert.ok(card.includes(`>${price}<`), `${name} · ${price}`);
      assert.ok(card.includes(scope), `${name} · ${scope}`);
    }
    for (const term of terms) assert.match(page, term);
  });
}
