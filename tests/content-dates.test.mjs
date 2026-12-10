import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { updateContentDates } from '../scripts/sync-content-dates.mjs';

test('date replacement uses parsed nodes, preserves executable content and is idempotent', () => {
  const script = '<script>window.example="<script>";</script >';
  const input = '<!doctype html><html><head><script type="application/ld+json">{"@type":"WebPage","dateModified":"2026-01-01"}</script ></head><body><h1>Example</h1>' + script + '</body></html>';
  const record = { modified: '2026-12-10' };
  const output = updateContentDates(input, '/example', record);
  assert.ok(output.includes(script));
  assert.ok(!output.includes('2026-01-01'));
  assert.equal((output.match(/"dateModified"/g) ?? []).length, 1);
  assert.equal(updateContentDates(output, '/example', record), output);
});

test('Signal landing pages expose the same substantive update date to readers and crawlers', () => {
  for (const file of ['public/signal/index.html', 'public/signal/es/index.html', 'public/signal/website-audit-service.html', 'public/signal/ai-website-modernisation.html']) {
    const html = readFileSync(file, 'utf8');
    const visible = html.match(/<time datetime="(\d{4}-\d{2}-\d{2})"[^>]*>[^<]+<\/time>/);
    assert.ok(visible, `${file}: visible update date`);
    const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const page = nodes.find(n => n['@type'] === 'WebPage');
    assert.equal(page?.dateModified, visible[1], file);
    assert.ok(!/last reviewed|última revisión/i.test(html.slice(Math.max(0, visible.index - 40), visible.index)), 'an update is not an invented human review');
  }
});
