import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activateSignalPage } from '../scripts/activate-signal-portal.mjs';
const html = readFileSync(new URL('../public/signal/index.html', import.meta.url), 'utf8');
const spanish = readFileSync(new URL('../public/signal/es/index.html', import.meta.url), 'utf8');
const service = readFileSync(new URL('../public/signal/website-audit-service.html', import.meta.url), 'utf8');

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
  assert.match(source, /prioritised fix plan/);
  assert.match(source, /Website changes are not included/);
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
    ['Business', '£297', 'Up to 50 public pages'],
    ['Extended', '£397', 'Up to 250 public pages'],
    ['Ecommerce', '£497', 'Up to 500 public pages'],
  ], [/up to 50 distinct public pages/i, /affected pages and evidence where available/i, /automated assessment delivered as a PDF in English or Spanish/, /prioritised fix plan/,
    /more than 500 pages, contact us for a quote/i, /two UK working days/,
    /no VAT charged/]],
  ['Spanish', spanish, [
    ['Empresa', '297 £', 'Hasta 50 páginas públicas'],
    ['Ampliado', '397 £', 'Hasta 250 páginas públicas'],
    ['Comercio electrónico', '497 £', 'Hasta 500 páginas públicas'],
  ], [/hasta 50 páginas públicas distintas/i, /C <small>\(55–69,9\)/, /páginas afectadas y las pruebas disponibles/, /se genera de forma automática y se entrega en PDF, en inglés o español/, /plan de mejoras por orden de prioridad/,
    /más de 500 páginas, pídenos un presupuesto/i, /dos días laborables del Reino Unido/,
    /sin IVA/]],
]) {
  test(`${language} report pricing pairs each fee with the page count and quotes sites over 500`, () => {
    const cards = Array.from(page.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g), match => match[1]);
    for (const [name, price, scope] of tiers) {
      const card = cards.find(content => content.includes(`<h3>${name}</h3>`));
      assert.ok(card, name);
      assert.ok(card.includes(`>${price}<`), `${name} · ${price}`);
      assert.ok(card.includes(scope), `${name} · ${scope}`);
    }
    for (const term of terms) assert.match(page, term);
    assert.doesNotMatch(page, /£197|197 £|(?:Up to 10 public pages|Hasta 10 páginas públicas)\b/i);
    assert.doesNotMatch(page, /up to 10 working days|hasta 10 días laborables|one verified finding|un hallazgo verificado/i);
  });
}

for (const [name, page, scope, exclusions, outcomes, delivery] of [
  ['English Signal hub', html, /search and AI readiness audit, not a design review/i, /colours, typography or visual design/, /actual search rankings or mentions in AI answers/, /Website changes are not included/],
  ['Spanish Signal hub', spanish, /auditoría para buscadores e IA, no una revisión de diseño/i, /colores, la tipografía ni el diseño visual/, /posiciones reales en buscadores ni menciones en respuestas de IA/, /no incluye cambios en la web/],
  ['Signal audit service page', service, /search and AI readiness audit, not a design review/i, /colours, typography or visual design/, /actual search rankings or mentions in AI answers/, /Website changes are not included/],
]) {
  test(name + ' explains the audit scope before the first call to action', () => {
    const hero = page.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.match(hero.split('<div class="actions">')[0], scope);
    assert.match(page, exclusions);
    assert.match(page, outcomes);
    assert.match(page, delivery);
    assert.match(page, /web team|equipo web/);
    assert.match(page, /separate fixed-fee quote|separate quote with a fixed fee|presupuesto aparte con un precio fijo/);
  });
}

for (const [name, page, included, originalOrder, states, webTeam, payment] of [
  ['English hub', html, /The Business report includes one recheck after your fixes are live/, /Email Sales with your original order reference/, /same scope.*fixed, still open or could not be verified/, 'to your web team', 'The Business report costs £297 total'],
  ['Spanish hub', spanish, /El informe Empresa incluye una comprobación de seguimiento una vez publicados los cambios/, /Escribe a Ventas con la referencia del pedido original/, /mismo alcance.*se han corregido.*siguen pendientes.*no hemos podido verificar/, 'a tu equipo web', 'El informe Empresa cuesta 297 £ en total'],
  ['Audit service page', service, /The £297 Business report includes one recheck after your fixes are live/, /Email Sales with your original order reference/, /same scope.*fixed, still open or could not be verified/, 'to your own web team first', null],
]) {
  test(name + ' scopes the included recheck to Business after live fixes', () => {
    const blocks = [...page.matchAll(/<p\b[^>]*data-signal-business-recheck[^>]*>(.*?)<\/p>/gs)];
    assert.equal(blocks.length, 1);
    const [block, text] = blocks[0];
    for (const condition of [included, originalOrder, states]) assert.match(text, condition);
    assert.doesNotMatch(text, /Extended|Ecommerce|Ampliado|Comercio electrónico|same day|working days|días laborables/i);
    assert.ok(page.indexOf(webTeam) >= 0 && page.indexOf(webTeam) < page.indexOf(block));
    if (payment) assert.ok(page.indexOf(payment) > page.indexOf(block));
  });
}
