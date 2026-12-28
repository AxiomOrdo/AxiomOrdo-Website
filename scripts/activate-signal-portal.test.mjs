import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { activateSignalPage } from './activate-signal-portal.mjs';

const productionOrigin = 'https://signal-live-web-36268973764.europe-west2.run.app';
const routes = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')).rewrites;

for (const [language, directory, otherPage] of [['en', '', '/signal/es/'], ['es', 'es/', '/signal']]) {
  const path = `/signal/${directory}index.html`;
  const page = readFileSync(new URL(`../public${path}`, import.meta.url), 'utf8');

  test(`${language} landing page links to the free grade, other language and localised sample`, () => {
    assert.ok(routes.some(route => route.source === `/signal/${directory}` && route.destination === path));
    assert.ok(page.includes(`data-signal-portal href="${productionOrigin}/?lang=${language}"`));
    assert.ok(page.includes(`href="${otherPage}" lang=`));
    if (language === "es") assert.match(page, /href="\/signal\/es\/sample-report.html" hreflang="es"/);
    else assert.match(page, /href="\/signal\/sample-report.html" hreflang="en">[^<]*\((?:in English|en inglés)\)/);
    assert.doesNotMatch(page, /noindex|Coming soon|Próximamente|30-day plan|plan de acción de 30 días/i);
    const offer = page.split('id="services"')[1].split('</section>')[0];
    assert.ok(offer.includes('data-signal-portal href="' + productionOrigin + '/?lang=' + language + '"'));
    assert.ok(offer.includes('href="/signal/' + directory + 'sample-report.html" hreflang="' + language + '"'));
    assert.match(offer, /<figcaption>.*(?:fictional|ficticio).*50.*<\/figcaption>/);
    assert.match(offer, /Google/);
    assert.equal(activateSignalPage(page, ''), page);
  });

  test(`overriding the verified portal origin preserves the ${language} page`, () => {
    const override = 'https://signal.axiomordo.com';
    const original = 'data-signal-portal href="' + productionOrigin + '/?lang=' + language + '"';
    const updated = 'data-signal-portal href="' + override + '/?lang=' + language + '"';
    assert.equal(page.split(original).length - 1, 2);
    assert.equal(activateSignalPage(page, override), page.replaceAll(original, updated));
    for (const url of [override + '.example.org', 'http://signal.axiomordo.com', override + '/path']) {
      assert.throws(() => activateSignalPage(page, url), /verified HTTPS Signal origin/);
    }
  });
}
