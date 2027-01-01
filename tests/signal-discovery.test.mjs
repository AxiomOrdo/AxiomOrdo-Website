import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const config = JSON.parse(read('vercel.json'));

test('regenerating the sitemap excludes the redirected Meriden homepage and both samples', () => {
  execFileSync(process.execPath, ['scripts/prerender-architecture.mjs']);
  const paths = [...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  for (const path of ['/meriden-compliance', '/meriden-compliance/', '/signal/sample-report.html', '/signal/es/sample-report.html']) {
    assert.ok(!paths.includes(path), `${path} must not be indexed`);
  }
  for (const path of ['/signal', '/signal/es/', '/signal/fire-risk-assessment-five-employee-rule.html']) {
    assert.ok(paths.includes(path), `${path} remains discoverable`);
  }
});

test('both illustrative sample reports tell crawlers not to index them', () => {
  for (const path of ['public/signal/sample-report.html', 'public/signal/es/sample-report.html']) {
    const head = read(path).split('</head>')[0];
    assert.ok(/<meta\s+name=['"]robots['"]\s+content=['"][^'"]*\bnoindex\b/.test(head), path);
  }
});

test('Signal aliases permanently redirect to an unredirected canonical landing page', () => {
  for (const [source, destination] of [
    ['/signal/', '/signal'], ['/signal/index.html', '/signal'],
    ['/signal/es', '/signal/es/'], ['/signal/es/index.html', '/signal/es/'],
  ]) {
    const redirect = config.redirects.find(r => r.source === source && !r.has);
    assert.equal(redirect?.destination, destination, source);
    assert.equal(redirect.permanent, true);
    assert.ok(!config.redirects.some(r => r.source === destination && !r.has));
    assert.ok(config.rewrites.some(r => r.source === destination));
  }
});

test('Signal navigation links use the English canonical URL directly', () => {
  for (const path of ['public/signal/es/index.html', 'public/signal/fire-risk-assessment-five-employee-rule.html']) {
    assert.ok(!/href=['"]\/signal\/['"]/.test(read(path)), path);
    assert.ok(read(path).includes('href="/signal"'), path);
  }
});

const intents = [
  'website-checker',
  'website-audit-service',
  'full-website-review',
  'ai-website-modernisation',
  'website-redesign-migration',
  'website-not-showing-on-google',
  'how-to-improve-my-website',
  'why-my-website-isnt-generating-leads',
  'ecommerce-website-audit',
].map(slug => '/signal/' + slug);

test('each Signal intent is a distinct indexable destination, not an alias or duplicate', () => {
  const titles = new Set();
  const descriptions = new Set();
  const sitemapUrls = [...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(sitemapUrls).size, sitemapUrls.length);
  for (const path of intents) {
    const page = read('public' + path + '.html');
    const canonical = 'https://www.axiomordo.com' + path;
    assert.ok(page.includes('<link rel="canonical" href="' + canonical + '">'), path);
    assert.equal(sitemapUrls.filter(url => url === canonical).length, 1, path);
    assert.ok(!sitemapUrls.includes(canonical + '.html') && !sitemapUrls.includes(canonical + '/'), path);
    assert.equal((page.match(/<h1\b/g) || []).length, 1, path);
    assert.doesNotMatch(page, /noindex/i);
    if (path === '/signal/website-checker') {
      assert.match(page, /Sign in with Google/);
      assert.match(page, /data-signal-portal href="https:\/\/signal-live-web-36268973764\.europe-west2\.run\.app\/\?lang=en"/);
    } else assert.doesNotMatch(page, /run\.app|data-signal-portal/i);
    assert.equal(config.rewrites.find(r => r.source === path)?.destination, path + '.html');
    assert.ok(!config.redirects.some(r => r.source === path && !r.has), path + ' must not redirect');
    assert.equal(config.redirects.find(r => r.source === path + '.html')?.destination, path);
    titles.add(page.match(/<title>([^<]+)<\/title>/)?.[1]);
    descriptions.add(page.match(/<meta name="description" content="([^"]+)"/)?.[1]);
  }
  assert.equal(titles.size, intents.length);
  assert.equal(descriptions.size, intents.length);
  assert.ok(!titles.has(undefined) && !descriptions.has(undefined));
});

test('Signal intent links and example scopes preserve the live free check and written quote boundaries', () => {
  const hub = read('public/signal/index.html');
  assert.match(hub, /id="free-check"[^>]*>[\s\S]*?data-signal-portal/);
  assert.ok(!config.rewrites.some(r => r.source.startsWith('/signal/') && r.source.includes(':')));
  for (const path of intents) {
    const page = read('public' + path + '.html');
    assert.ok(hub.includes('href="' + path + '"'), 'hub links ' + path);
    assert.ok(page.includes('href="/signal"') && (path === "/signal/website-checker" || page.includes('href="/signal#free-check"')), path);
    assert.ok(intents.filter(other => other !== path && page.includes('href="' + other + '"')).length >= 2, path);
    assert.match(page, /Illustrative scenario/);
    assert.doesNotMatch(page, /£197|10 public pages|guaranteed rankings/i);
  }
  const standard = read('public/signal/website-audit-service.html');
  assert.match(standard, /£47 total · up to 50 pages/i);
  assert.match(standard, /UK business buyers/i);
  assert.match(standard, /automated PDF/i);
  assert.match(standard, /Website changes and follow-up reports are not included/i);
  const larger = read('public/signal/full-website-review.html');
  assert.match(larger, /Larger or uncertain scopes \u00b7 written quote/i);
  assert.match(larger, /Agree the public page coverage and price in writing/i);
  for (const page of [standard, larger]) assert.doesNotMatch(page, /\u00a3297|\u00a3397|\u00a3497|&pound;(?:297|397|497)/i);
  assert.match(larger, /not an unlimited crawl/i);
  const modernisation = read('public/signal/ai-website-modernisation.html');
  assert.match(modernisation, /scoped and quoted separately/i);
  assert.match(modernisation, /not a promise to appear/i);
});

test('Signal canonical routes return the intended built HTML and work on mobile without scripts', async () => {
  const {createServer} = await import('node:http');
  const {chromium} = (await import('../apps/aopdf/node_modules/playwright/index.js')).default;
  const dist = new URL('../dist/', import.meta.url);
  const types = {'.html':'text/html','.css':'text/css','.jpg':'image/jpeg','.js':'application/javascript'};
  const service = createServer((req,res) => {
    const path = new URL(req.url, 'http://fixture.invalid').pathname;
    const redirect = config.redirects.find(r => !r.has && r.source === path);
    if (redirect) { res.writeHead(redirect.permanent ? 308 : 307, {Location:redirect.destination}); res.end(); return; }
    const file = config.rewrites.find(r => r.source === path)?.destination ?? path;
    if (!file.startsWith('/signal/') && !file.startsWith('/analytics/')) {res.writeHead(404); res.end(); return;}
    try {
      const data=readFileSync(new URL('.'+file,dist));
      res.setHeader('Content-Type',types[file.slice(file.lastIndexOf('.'))] ?? 'application/octet-stream');
      res.end(data);
    } catch {res.writeHead(404); res.end();}
  });
  await new Promise(resolve => service.listen(0,'127.0.0.1',resolve));
  const origin = 'http://127.0.0.1:' + service.address().port;
  let browser;
  try {
    browser = await chromium.launch(process.env.SIGNAL_TEST_CHROMIUM ? {executablePath:process.env.SIGNAL_TEST_CHROMIUM} : {});
    for (const width of [320,768,1280]) {
      const context = await browser.newContext({javaScriptEnabled:false,viewport:{width,height:900}});
      const page = await context.newPage();
      await context.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
      for (const path of ['/signal', ...intents]) {
        const response = await page.goto(origin + path);
        assert.equal(response.status(), 200, path);
        assert.equal(response.request().redirectedFrom(), null, path);
        assert.equal(await page.getByRole('heading',{level:1}).count(), 1, path);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + ' fits ' + width);
        if (path === '/signal') {
          const cards = page.locator('.intent-links > li > a.intent-card');
          assert.equal(await cards.count(), 9);
          assert.deepEqual(await cards.evaluateAll(links => links.map(link => link.getAttribute('href'))), intents);
          assert.equal(await page.locator('.intent-links svg[aria-hidden="true"]').count(), 9);
          assert.equal(await page.locator('.intent-links a a, .intent-links a button, .intent-links [tabindex]').count(), 0);
          const columns = width >= 1280 ? 3 : width >= 768 ? 2 : 1;
          assert.deepEqual(await cards.evaluateAll(links => {
            const y = new Map();
            for (const link of links) {
              const top = Math.round(link.getBoundingClientRect().top);
              y.set(top, (y.get(top)||0) + 1);
            }
            return [...y.values()];
          }), Array.from({length:Math.ceil(9/columns)}, (_, index) => Math.min(columns,9 - index*columns)));
          const cardName = await cards.first().getAttribute('aria-labelledby');
          assert.equal(await page.locator('#'+cardName).textContent(), 'Free website checker');
          await cards.first().focus();
          assert.equal(await cards.first().evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'), true);
          await page.keyboard.press('Tab');
          assert.equal(await page.locator(':focus').getAttribute('href'), intents[1]);
          await Promise.all([page.waitForURL(origin + intents[1]), page.keyboard.press('Enter')]);
          await page.goto(origin + '/signal');
          await Promise.all([page.waitForURL(origin + intents.at(-1)), cards.last().click({position:{x:10,y:10}})]);
          continue;
        }
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('href'), '#main', path + ' skip link');
        if (path === '/signal/website-checker') {
          await page.locator('main a[data-signal-portal][href$="/?lang=en"]').waitFor();
          continue;
        }
        await page.locator('main a[href="/signal#free-check"]').first().click();
        assert.equal(page.url(), origin + '/signal#free-check', path);
        const portal = new URL(await page.locator('#free-check a[data-signal-portal]').getAttribute('href'));
        assert.equal(portal.protocol, 'https:');
        assert.equal(portal.searchParams.get('lang'), 'en');
      }
      await context.close();
    }
  } finally {await browser?.close(); await new Promise(resolve => service.close(resolve));}
});


test('buyer questions get distinct answers without extending the automated offer', () => {
  const get = slug => read('public/signal/' + slug + '.html');
  assert.match(get('website-not-showing-on-google'), /website ranking higher/);
  assert.match(get('how-to-improve-my-website'), /Three checks you can do today/);
  assert.match(get('why-my-website-isnt-generating-leads'), /Check the route to an enquiry/);
  assert.match(get('ecommerce-website-audit'), /does not inspect private feeds, Search Console, sales data, payment flows/);
  assert.match(get('ecommerce-website-audit'), /does not walk a route you nominate/);
  assert.match(get('website-audit-service'), /ask us for a separate quote/);
  assert.match(get('ai-website-modernisation'), /Search crawler access is separate from permission/);
});

test('free grade and UK-only paid offer remain separate in English and Spanish', () => {
  for (const [path, restriction] of [
    ['public/signal/index.html', /UK business buyers only/i],
    ['public/signal/es/index.html', /Solo para empresas del Reino Unido/i],
  ]) {
    const page = read(path);
    const instrument = page.match(/<div class="instrument"[\s\S]*?<aside class="sample"/)?.[0];
    assert.ok(instrument, path);
    assert.match(instrument, /data-signal-portal/);
    assert.doesNotMatch(instrument, restriction);
    assert.match(page, new RegExp('<article class="card"><h3>[^<]+</h3><p class="price">[^<]*47[^<]*</p><p>[^<]*' + restriction.source, 'i'));
    assert.equal((page.match(new RegExp(restriction.source, 'gi')) || []).length, 1);
  }
});

test('homepage questions take readers to a matching guide and free checker', () => {
  const home = read('index.html');
  for (const [slug, id] of [
    ['website-audit-service', 'audit-cost'],
    ['website-not-showing-on-google', 'traffic-drop'],
    ['why-my-website-isnt-generating-leads', 'enquiry-rate'],
  ]) {
    assert.ok(home.includes('href="/signal/' + slug + '#' + id + '"'), slug);
    const guide = read('public/signal/' + slug + '.html').split('<article class="section buyer-guide"')[1].split('</article>')[0];
    assert.ok(guide.includes('<h2 id="' + id + '">'), slug);
    assert.ok(guide.includes('href="/signal/website-checker"'), slug);
  }
});
