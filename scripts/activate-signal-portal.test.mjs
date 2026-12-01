import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { activateSignalPage } from './activate-signal-portal.mjs';
const original = readFileSync(new URL('../public/signal/index.html',import.meta.url),'utf8');
test('unconfigured deployments retain the enquiry page', () => assert.equal(activateSignalPage(original,''),original));
test('activated page leads to the verified portal and states the price', () => {
  const page = activateSignalPage(original,'https://signal.axiomordo.com');
  assert.match(page,/href="https:\/\/signal\.axiomordo\.com\/"/);
  assert.match(page,/£197/);
  for (const content of [original, page]) {
    assert.match(content, /missing from a buyer’s AI shortlist/);
    assert.match(content, /What could keep your expertise out of the answer/);
    assert.match(content, /id="main"/);
    assert.match(content, /id="services"/);
    assert.match(content, /href="\/signal\/sample-report\.html"/);
    assert.doesNotMatch(content, /check for yourself/);
  }
  assert.doesNotMatch(page,/Coming soon|Bookings and online payments are not open/i);
});
test('rejects unrelated or malformed targets', () => {
  for (const url of ['https://signal.axiomordo.com.example.org','http://signal.axiomordo.com','https://signal.axiomordo.com/path']) {
    assert.throws(() => activateSignalPage(original,url));
  }
});
