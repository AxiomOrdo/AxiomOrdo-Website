import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const auth = 'https://da-customer-auth-264218818430.europe-west2.run.app';
const trial = 'https://da-trial-67645337660.europe-west2.run.app';
test('only explicit login routes reach the login service before the DA catchall', () => {
  const paths = ['/da/login', '/da/auth/password', '/da/auth/reset', '/da/auth/session', '/da/auth/logout'];
  const catchall = config.rewrites.findIndex(r => r.source === '/da/:path*');
  assert.ok(catchall >= 0);
  assert.deepEqual(config.rewrites.filter(r => new URL(r.destination, 'https://www.axiomordo.com').origin === auth).map(r => r.source), paths);
  for (const path of paths) {
    const index = config.rewrites.findIndex(r => r.source === path);
    assert.ok(index >= 0 && index < catchall);
    assert.equal(config.rewrites[index].destination, auth + path);
  }
});
test('the site has a Trial-only holding response and a separate Pro status page', () => {
  for (const source of ['/da', '/da/', '/da/basic/report']) {
    assert.deepEqual(config.rewrites.find(r => r.source === source),
      {source, destination: '/da-trial-unavailable.html', statusCode: 503});
  }
  assert.equal(config.rewrites.find(r => r.source === '/da/workspace/').destination, '/da-workspace-status.html');
  assert.equal(config.rewrites.find(r => r.source === '/da/:path*').statusCode, 404);
  for (const rule of config.rewrites) {
    const destination = new URL(rule.destination, 'https://www.axiomordo.com');
    assert.notEqual(destination.origin, trial);
    assert.ok(!destination.hostname.split('.')[0].startsWith('da-premium-'));
  }
});
test('the Trial account link reaches the status page and login retains its usual address', () => {
  for (const path of ['/da/account', '/da/account/']) {
    const rule = config.redirects.find(r => r.source === path);
    assert.equal(rule?.destination, '/da/workspace/');
    assert.equal(rule?.permanent, false);
  }
  assert.equal(config.redirects.find(r => r.source === '/da/login/')?.destination, '/da/login');
  assert.equal(config.redirects.find(r => r.source === '/da/workspace')?.destination, '/da/workspace/');
});
