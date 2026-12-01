import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function activateSignalPage(source, origin) {
  if (!origin) return source;
  const url = new URL(origin);
  const allowedHost = url.hostname === 'signal.axiomordo.com' ||
    /^signal-web-[0-9]+\.europe-west2\.run\.app$/.test(url.hostname);
  if (!allowedHost || url.protocol !== 'https:' || url.origin !== origin || url.username || url.password || url.port) {
    throw new Error('SIGNAL_PORTAL_ORIGIN must be the verified HTTPS Signal origin.');
  }
  const main = `<main>
    <section class="hero"><div class="wrap"><h1>Get your website’s readiness grade.</h1>
    <p>Sign in and enter a public website. Signal checks crawler access, page structure, company identity, evidence and freshness.</p>
    <div class="actions"><a class="link-btn" href="${url.origin}/">Check a website for free</a></div></div></section>
    <section class="section"><div class="wrap"><h2>What your grade means</h2>
    <p>An A is the top grade. For grades B to E, you can buy the full automated report for £197 plus applicable tax. It arrives by email and stays available in your account.</p>
    <p>If the site is too large or there is too little evidence, Signal explains why it could not issue a grade.</p>
    <p>After the report, you can request a webmaster brief or an implementation sprint. Quarterly monitoring is available as a follow-up.</p></div></section></main>`;
  if (!/<main\b[^>]*>[\s\S]*?<\/main>/.test(source)) throw new Error('Missing Signal page main landmark.');
  return source.replace(/<main\b[^>]*>[\s\S]*?<\/main>/,main)
    .replace('Service bookings are coming soon.','Free website readiness grading and optional paid reports.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.env.SIGNAL_PORTAL_ORIGIN) {
  const file = resolve('dist/signal/index.html');
  writeFileSync(file, activateSignalPage(readFileSync(file,'utf8'),process.env.SIGNAL_PORTAL_ORIGIN));
}
