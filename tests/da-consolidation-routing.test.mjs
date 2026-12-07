import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import routing from '@vercel/routing-utils';
import {previewConfig, publicProjectRoute, trialOrigin} from '../scripts/da-trial/preview-routes.mjs';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const baseline = routing.getTransformedRoutes(config).routes;
const active = previewConfig(config, trialOrigin, 'preview');
const holding = previewConfig(config, trialOrigin, 'preview', 'holding');
const oldOrigin = 'https://da-trial-67645337660.europe-west2.run.app';
const auth = 'https://da-customer-auth-264218818430.europe-west2.run.app';
function destinationOrigin(destination) {
  return destination ? new URL(destination, 'https://www.axiomordo.com').origin : null;
}

function rewrite(list, path) {
  return list.find(r => r.dest && !r.status?.toString().startsWith('3') && new RegExp(r.src).test(path));
}

test('only supported anonymous paths reach Trial and credentials are removed at the CDN', () => {
  for (const path of ['/da','/da/','/da/basic/report','/da/privacy','/da/cookies','/da/terms',
    '/da/accessibility','/da/gallery/manifest','/da/gallery/assets/example.png','/da/gallery/download/example.docx']) {
    const rule = rewrite(active.routes, path);
    assert.ok(destinationOrigin(rule.dest) === trialOrigin);
    for (const key of ['cookie','authorization','x-serverless-authorization']) {
      assert.ok(rule.transforms.some(t => t.type === 'request.headers' && t.op === 'delete' && t.target.key === key));
    }
    assert.ok(rule.transforms.some(t => t.type === 'response.headers' && t.target.key === 'set-cookie'));
  }
  for (const path of ['/da/workspace/prepare','/da/auth/unknown','/da/nonexistent']) {
    assert.equal(rewrite(active.routes, path).status, 404);
  }
  assert.equal(rewrite(active.routes, '/da/workspace/').dest, '/da-workspace-status.html');
  assert.ok(!active.routes.some(r => destinationOrigin(r.dest) === oldOrigin));
});

test('login, session and unrelated routing compile exactly as in the original deployment', () => {
  function nonTrial(r) {
    return !(destinationOrigin(r.dest) === oldOrigin || destinationOrigin(r.dest) === trialOrigin
      || ['/da-workspace-status.html','/da-trial-unavailable.html'].includes(r.dest?.split('?')[0]));
  }
  assert.deepEqual(active.routes.filter(nonTrial), baseline.filter(nonTrial));
  for (const p of ['/da/login','/da/auth/password','/da/auth/reset','/da/auth/session','/da/auth/logout']) {
    assert.equal(rewrite(active.routes, p).dest, auth + p);
    assert.deepEqual(rewrite(active.routes, p), rewrite(baseline, p));
  }
  assert.ok(!config.rewrites.some(r => destinationOrigin(r.destination) === oldOrigin));
});

test('holding mode closes every Trial path with 503 and preserves workspace, sign-in and unrelated routes', () => {
  assert.equal(holding.routes.length, active.routes.length);
  for (const [i, rule] of active.routes.entries()) {
    const next = holding.routes[i];
    if (destinationOrigin(rule.dest) === trialOrigin) {
      assert.equal(next.src, rule.src);
      assert.equal(next.status, 503);
      assert.equal(next.dest, '/da-trial-unavailable.html');
      assert.match(next.headers['Cache-Control'], /no-store/);
    } else assert.deepEqual(next, rule);
  }
  assert.ok(!holding.routes.some(r => destinationOrigin(r.dest) === oldOrigin || destinationOrigin(r.dest) === trialOrigin));
});

test('unexpected origins, environments, modes and drift fail before generation', () => {
  for (const env of ['production',undefined,'development']) assert.throws(() => previewConfig(config, trialOrigin, env));
  for (const origin of [oldOrigin,auth,'https://example.invalid']) assert.throws(() => previewConfig(config, origin, 'preview'));
  assert.throws(() => previewConfig(config, trialOrigin, 'preview', 'other'));
  const drift = structuredClone(config);
  drift.rewrites.find(r => r.source === '/da/auth/session').destination = '/changed';
  assert.throws(() => previewConfig(drift, trialOrigin, 'preview'));
});

test('the canonical CDN overlay matches exactly the tested Trial paths and leaves protected routes alone', () => {
  const rule = publicProjectRoute();
  assert.deepEqual(rule.has, [{type:'host', value:'www.axiomordo.com'}]);
  const pattern = new RegExp(rule.src);
  for (const path of ['/da','/da/','/da/basic/report','/da/privacy','/da/gallery/assets/cover-01.png']) {
    assert.equal(path.replace(pattern, rule.dest), trialOrigin + path);
    assert.deepEqual(rule.transforms, rewrite(active.routes, path).transforms);
  }
  for (const path of ['/da/workspace/','/da/login','/da/auth/session','/da/auth/logout','/da/gallery/download/a/b','/da/unknown']) {
    assert.equal(pattern.test(path), false);
  }
});
