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
