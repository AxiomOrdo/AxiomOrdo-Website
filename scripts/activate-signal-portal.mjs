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
  const action = '<div class="actions"><a class="link-btn" href="' + url.origin + '/">Check a website for free</a><a href="/signal/sample-report.html">View a sample report</a></div>';
  const services = `<section class="section" id="services" aria-labelledby="offers"><div class="wrap">
    <h2 id="offers">What your grade means</h2>
    <p>An A is the top grade. For grades B to E, you can buy the full automated report for £197 plus applicable tax. It arrives by email and stays available in your account.</p>
    <p>If the site is too large or there is too little evidence, Signal explains why it could not issue a grade.</p>
    <p>After the report, you can request a webmaster brief or an implementation sprint. Quarterly monitoring is available as a follow-up.</p></div></section>`;
  const actions = /<div class="actions">[\s\S]*?<\/div>/;
  const offers = /<section class="section" id="services"[\s\S]*?<\/section>/;
  if (!actions.test(source) || !offers.test(source)) throw new Error('Missing Signal signup or services section.');
  return source.replace(actions, action).replace(offers, services)
    .replace('Service bookings are coming soon.', 'Free website readiness grading and optional paid reports.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.env.SIGNAL_PORTAL_ORIGIN) {
  const file = resolve('dist/signal/index.html');
  writeFileSync(file, activateSignalPage(readFileSync(file,'utf8'),process.env.SIGNAL_PORTAL_ORIGIN));
}
