import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

export function parseLedger(text) {
  return text.split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#')).map((line, i) => {
    const fields = line.split('\t').map(field => field.trim());
    const [url, http, html, h1, description] = fields;
    if (fields.length !== 5 || !/^https?:\/\//.test(url) || !['Yes', 'No'].includes(html) || !description) {
      throw new Error(`Invalid ledger row ${i + 1}`);
    }
    new URL(url);
    return { url, http, html, h1, description, assessed: html === 'Yes' };
  });
}

// Intentionally supports this repository's literal and named-parameter rules.
// Unknown conditional/routing syntax is reported as unverified, not guessed.
function matchRule(rule, url) {
  const names = [];
  const escaped = rule.source.split(/(:[A-Za-z][\w]*\*?)/).map(part => {
    if (part.startsWith(':')) { names.push(part.slice(1).replace(/\*$/, '')); return part.endsWith('*') ? '(.*)' : '([^/]+)'; }
    return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }).join('');
  const match = new RegExp(`^${escaped}$`).exec(url.pathname);
  if (!match) return null;
  if (rule.has?.some(c => c.type === 'host' && c.value !== url.hostname)) return null;
  if (rule.missing?.length || rule.has?.some(c => c.type !== 'host')) return { unsupported: true };
  const params = Object.fromEntries(names.map((name, i) => [name, match[i + 1]]));
  return { destination: rule.destination.replace(/:([A-Za-z][\w]*)\*?/g, (_, name) => params[name] ?? '') };
}

export function resolveLocalPage(input, distDir, config) {
  let url = new URL(input);
  const origin = url.origin;
  const redirects = [];
  const visited = new Set();
  const result = (via, extra = {}) => ({ file: null, status: null, finalUrl: url.href, redirects, via, ...extra });
  for (let hop = 0; hop < 20; hop++) {
    if (visited.has(url.href)) return result('redirect-loop');
    visited.add(url.href);
    let redirected = false;
    for (const rule of config.redirects ?? []) {
      const match = matchRule(rule, url);
      if (!match) continue;
      if (match.unsupported) return result('unverified-condition');
      const destination = new URL(match.destination, url);
      const status = rule.statusCode ?? (rule.permanent ? 308 : 307);
      redirects.push({ from: url.href, to: destination.href, status });
      url = destination;
      if (url.origin !== origin) return result('external-redirect', { status });
      redirected = true;
      break;
    }
    if (redirected) continue;
    let pathname = url.pathname;
    let via = 'filesystem';
    let status = 200;
    for (const rule of config.rewrites ?? []) {
      const match = matchRule(rule, url);
      if (!match) continue;
      if (match.unsupported) return result('unverified-condition');
      const destination = new URL(match.destination, url);
      status = rule.statusCode ?? 200;
      if (destination.origin !== origin) return result('external-rewrite', { destination: destination.href, status: null });
      pathname = destination.pathname;
      via = 'rewrite';
      break;
    }
    if (status < 200 || status >= 300) return result('http-error', { status, destination: pathname });
    const relative = decodeURIComponent(pathname).replace(/^\//, '');
    const candidates = pathname === '/' ? ['index.html'] : /\.html?$/.test(relative) ? [relative] :
      [relative.replace(/\/$/, '') + '/index.html', ...(config.cleanUrls ? [relative + '.html'] : [])];
    for (const file of candidates) {
      const absolute = path.resolve(distDir, file);
      if (!absolute.startsWith(path.resolve(distDir) + path.sep)) return result('unsafe-path');
      if (existsSync(absolute) && statSync(absolute).isFile()) return result(via, { file: file.replaceAll('\\', '/'), status });
    }
    return result('missing');
  }
  return result('redirect-limit');
}

export function normalizeProfile(value) {
  let url;
  try { url = new URL(value); } catch { return null; }
  if (!['https:', 'http:'].includes(url.protocol)) return null;
  url.search = ''; url.hash = '';
  const host = url.hostname.replace(/^www\./, '');
  const pathname = url.pathname.replace(/\/$/, '');
  if (host === 'find-and-update.company-information.service.gov.uk') {
    const company = pathname.match(/^\/company\/([0-9A-Z]+)(?:\/officers)?$/i);
    if (!company) return null;
    url.pathname = `/company/${company[1]}`;
  } else if (host === 'github.com') {
    if (!/^\/[^/]+$/.test(pathname)) return null;
  } else if (host === 'linkedin.com') {
    if (!/^\/company\/[^/]+$/.test(pathname)) return null;
  } else if (host === 'britishveteranowned.co.uk') {
    if (!/^\/directory\/[^/]+$/.test(pathname)) return null;
  } else return null; // Other hosts need a documented company-profile rule.
  return url.href.replace(/\/$/, '');
}
