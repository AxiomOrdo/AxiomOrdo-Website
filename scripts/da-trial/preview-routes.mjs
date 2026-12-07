// Compile a separate DA preview configuration. The source vercel.json is read-only.
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import routing from '@vercel/routing-utils';

const oldTrial = 'https://da-trial-67645337660.europe-west2.run.app';
export const trialOrigin = 'https://da-trial-public-264218818430.europe-west2.run.app';
const authOrigin = 'https://da-customer-auth-264218818430.europe-west2.run.app';
const authPaths = ['/da/login', '/da/auth/password', '/da/auth/reset', '/da/auth/session', '/da/auth/logout'];
const oldPaths = ['/da/workspace/', '/da', '/da/', '/da/:path*'];
const publicPaths = [
  '/da', '/da/', '/da/privacy', '/da/cookies', '/da/terms', '/da/accessibility', '/da/basic/report',
  '/da/plans', '/da/gallery', '/da/gallery/manifest', '/da/gallery/assets/:file', '/da/gallery/download/:file',
  '/da/pro', '/da/business', '/da/business/styles/axiomordo-executive',
  '/da/business/styles/meriden-minimal', '/da/business/styles/ards-experimental',
];
const holdPage = '/da-trial-unavailable.html';
const workspacePage = '/da-workspace-status.html';

const credentials = ['cookie', 'authorization', 'proxy-authorization', 'x-serverless-authorization',
  'x-forwarded-authorization', 'x-goog-iap-jwt-assertion', 'x-api-key'];
const transforms = [
  ...credentials.map(key => ({type: 'request.headers', op: 'delete', target: {key}})),
  {type: 'response.headers', op: 'delete', target: {key: 'set-cookie'}},
];
const isDa = r => r.source === '/da' || r.source.startsWith('/da/');
const authRules = authPaths.map(source => ({source, destination: authOrigin + source}));
const legacyRules = oldPaths.map(source => ({source, destination: oldTrial + source}));

function serviceRules(mode) {
  return [
    {source: '/da/workspace/', destination: workspacePage},
    ...publicPaths.map(source => mode === 'holding'
      ? {source, destination: holdPage, statusCode: 503}
      : {source, destination: trialOrigin + source}),
    {source: '/da/:path*', destination: holdPage, statusCode: 404},
  ];
}

function withServiceRules(config, mode) {
  const current = config.rewrites.filter(isDa);
  const legacy = current.some(rule => rule.destination.startsWith(oldTrial + '/'));
  assert.deepEqual(current, [...authRules, ...(legacy ? legacyRules : serviceRules('holding'))],
    'DA route order, destination or conditions changed');
  const replacements = serviceRules(mode);
  const rewrites = config.rewrites.flatMap(rule => {
    if (rule.source === '/da/workspace/') return replacements;
    return isDa(rule) && !authPaths.includes(rule.source) ? [] : [rule];
  });
  return {...config, rewrites};
}

// The site's default is a real 503 if the narrow public CDN rule is disabled.
export function holdingConfig(config) {
  const result = withServiceRules(config, 'holding');
  const accountPaths = ['/da/account', '/da/account/'];
  const entries = result.redirects.filter(r => accountPaths.includes(r.source));
  assert.deepEqual(entries.map(r => r.source), accountPaths, 'DA account entry changed');
  for (const entry of entries) {
    assert.ok(['/da/login', '/da/workspace/'].includes(entry.destination) && entry.permanent === false,
      'Unexpected account destination or redirect type');
  }
  const redirects = result.redirects.map(r => accountPaths.includes(r.source)
    ? {...r, destination:'/da/workspace/'} : r);
  const paths = ['/da/workspace/', workspacePage, holdPage];
  const statusHeaders = [
    {key: 'Cache-Control', value: 'private, no-store'},
    {key: 'Referrer-Policy', value: 'no-referrer'},
    {key: 'X-Robots-Tag', value: 'noindex'},
  ];
  const extra = paths.filter(source => !result.headers.some(row => row.source === source
    && row.headers?.some(header => header.key === 'X-Robots-Tag' && header.value === 'noindex')));
  return {...result, redirects, headers:[...result.headers, ...extra.map(source => ({source, headers:statusHeaders}))]};
}

// Apply only at the existing canonical hostname. The captures reproduce only allowlisted paths.
export function publicProjectRoute() {
  const paths = publicPaths.map(path => path.replace(':file', '[A-Za-z0-9._-]+'));
  return {src: '^(' + paths.join('|') + ')$', dest: trialOrigin + '$1',
    has:[{type:'host', value:'www.axiomordo.com'}], caseSensitive:true, transforms:structuredClone(transforms)};
}

export function previewConfig(config, origin, environment, mode = 'trial') {
  assert.equal(environment, 'preview', 'Preview-only operation');
  assert.equal(origin, trialOrigin, 'Unexpected Trial service');
  assert.ok(mode === 'trial' || mode === 'holding', 'Unknown Trial mode');
  const source = withServiceRules(holdingConfig(config), mode);
  const {redirects, headers, rewrites, ...settings} = source;
  const compiled = routing.getTransformedRoutes({redirects, headers, rewrites});
  assert.ifError(compiled.error);
  for (const route of compiled.routes) {
    if (route.dest?.startsWith(origin + '/')) {
      route.transforms = structuredClone(transforms);
    } else if (route.dest?.split('?')[0] === holdPage || route.dest === workspacePage) {
      // The compiler appends unused path captures as query parameters. Status pages need none.
      route.dest = route.dest.split('?')[0];
      route.headers = {...route.headers, 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex'};
    }
  }
  return {...settings, routes: compiled.routes};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [,,origin,output,mode] = process.argv;
  assert.ok(output, 'Supply a new output path');
  assert.notEqual(resolve(output), resolve('vercel.json'), 'Do not overwrite production configuration');
  const config = previewConfig(JSON.parse(readFileSync('vercel.json', 'utf8')), origin, process.env.VERCEL_ENV, mode);
  writeFileSync(output, JSON.stringify(config, null, 2) + '\n', {flag: 'wx'});
}
