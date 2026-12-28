import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function activateSignalPage(source, origin) {
  if (!origin) return source;
  const url = new URL(origin);
  const allowedHost = url.hostname === 'signal.axiomordo.com' ||
    /^signal-(?:live-)?web-[0-9]+\.europe-west2\.run\.app$/.test(url.hostname);
  if (!allowedHost || url.protocol !== 'https:' || url.origin !== origin || url.username || url.password || url.port) {
    throw new Error('SIGNAL_PORTAL_ORIGIN must be the verified HTTPS Signal origin.');
  }
  const portalLink = /data-signal-portal href="https:\/\/[^/"]+\/(\?lang=(?:en|es))"/g;
  if (!portalLink.test(source)) throw new Error('Missing localized Signal portal link.');
  return source.replace(portalLink, `data-signal-portal href="${url.origin}/$1"`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.env.SIGNAL_PORTAL_ORIGIN) {
  for (const path of ['dist/signal/index.html', 'dist/signal/es/index.html', 'dist/signal/website-checker.html']) {
    const file = resolve(path);
    writeFileSync(file, activateSignalPage(readFileSync(file, 'utf8'), process.env.SIGNAL_PORTAL_ORIGIN));
  }
}
