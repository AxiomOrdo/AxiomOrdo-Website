import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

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
