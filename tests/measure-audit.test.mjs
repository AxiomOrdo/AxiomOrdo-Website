import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const script = fileURLToPath(new URL('../scripts/measure-audit.mjs', import.meta.url));
function measure({ rows, files = {}, config = {}, newline = '\n' }) {
  const root = mkdtempSync(path.join(tmpdir(), 'audit-scope-'));
  try {
    mkdirSync(path.join(root, 'dist'));
    for (const [file, html] of Object.entries({ 'index.html': '<h1>Homepage</h1>', ...files })) {
      const target = path.join(root, 'dist', file);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, html);
    }
    writeFileSync(path.join(root, 'vercel.json'), JSON.stringify(config));
    writeFileSync(path.join(root, 'ledger.tsv'), rows.join(newline) + newline);
    const result = spawnSync(process.execPath, [script, '--ledger', 'ledger.tsv', '--json', 'result.json'], { cwd: root, encoding: 'utf8' });
    if (result.status !== 0) return { error: result.stderr, status: result.status };
    return JSON.parse(readFileSync(path.join(root, 'result.json'), 'utf8'));
  } finally { rmSync(root, { recursive: true, force: true }); }
}
const row = (url, assessed = true) => `https://www.axiomordo.com${url}\t200\t${assessed ? 'Yes' : 'No'}\t1\t${assessed ? 'Present' : 'Not assessed'}`;

test('CRLF and LF preserve the original assessed population', () => {
  for (const newline of ['\n', '\r\n']) {
    const result = measure({ rows: [row('/'), row('/excluded', false)], newline });
    assert.equal(result.scope.ledger, 2);
    assert.equal(result.scope.assessed, 1);
  }
});
test('malformed ledger rows fail rather than changing the population silently', () => {
  const result = measure({ rows: ['https://www.axiomordo.com/\t200'] });
  assert.equal(result.status, 1);
  assert.match(result.error, /Invalid ledger row/);
});
test('missing product output is unmeasured, never a homepage copy', () => {
  const result = measure({ rows: [row('/'), row('/ao-pdf/tools/merge/')] });
  assert.equal(result.scope.resolved, 1);
  assert.equal(result.scope.complete, false);
  assert.equal(result.coverage[1].via, 'missing');
  assert.equal(result.coverage[1].file, null);
});
test('redirects precede stale local copies and rewrites preserve error status', () => {
  const result = measure({
    rows: [row('/old'), row('/da'), row('/guide')],
    files: { 'old/index.html': '<h1>Stale copy</h1>', 'holding.html': '<h1>Unavailable</h1>', 'guide.html': '<h1>Actual guide</h1>' },
    config: {
      redirects: [{ source: '/old', destination: 'https://www.meridencompliance.com/new', permanent: true }],
      rewrites: [{ source: '/da', destination: '/holding.html', statusCode: 503 }, { source: '/guide', destination: '/guide.html' }],
    },
  });
  assert.equal(result.scope.resolved, 1);
  assert.equal(result.coverage[0].via, 'external-redirect');
  assert.equal(result.coverage[0].finalUrl, 'https://www.meridencompliance.com/new');
  assert.equal(result.coverage[1].status, 503);
  assert.equal(result.coverage[2].file, 'guide.html');
});
test('named wildcard redirects resolve locally and loops remain unmeasured', () => {
  const result = measure({ rows: [row('/old/one'), row('/loop')], files: { 'guides/one.html': '<h1>One</h1>' }, config: {
    redirects: [{ source: '/old/:slug', destination: '/guides/:slug', permanent: true }, { source: '/loop', destination: '/loop', permanent: true }],
    rewrites: [{ source: '/guides/:path*', destination: '/guides/:path*.html' }],
  } });
  assert.equal(result.scope.resolved, 1);
  assert.equal(result.coverage[0].finalUrl, 'https://www.axiomordo.com/guides/one');
  assert.equal(result.coverage[1].via, 'redirect-loop');
});
test('officers links do not inflate the number of company profiles', () => {
  const result = measure({ rows: [row('/')], files: { 'index.html': '<a href="https://find-and-update.company-information.service.gov.uk/company/17179868">Company</a><a href="https://find-and-update.company-information.service.gov.uk/company/17179868/officers">Officers</a>' } });
  assert.equal(result.findings['06'].local, 1);
});

test('a source-code citation and a personal sameAs are not company profiles', () => {
  const result = measure({ rows: [row('/')], files: { 'index.html': '<a href="https://github.com/AxiomOrdo">Company profile</a><a href="https://github.com/AxiomOrdo/AxiomOrdo-Website/commit/123">Evidence</a><script type="application/ld+json">{"@type":"Person","sameAs":["https://github.com/some-person"]}</script>' } });
  assert.deepEqual(result.findings['06'].profiles, ['https://github.com/AxiomOrdo']);
});
