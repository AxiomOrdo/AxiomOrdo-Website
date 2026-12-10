import { readFileSync, writeFileSync } from 'node:fs';
import { signalDates, displayDate } from './content-dates.mjs';

for (const [route, record] of Object.entries(signalDates)) {
  const file = `public/${record.file}`;
  let html = readFileSync(file, 'utf8');
  // Own only WebPage modification metadata; preserve breadcrumbs and Article data.
  html = html.replace(/\s*<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (tag, body) => {
    const node = JSON.parse(body);
    return node['@type'] === 'WebPage' && node.dateModified ? '' : tag;
  });
  html = html.replace(/\s*<p class="content-updated" data-content-date>[\s\S]*?<\/p>/g, '');
  const metadata = { '@context': 'https://schema.org', '@type': 'WebPage', url: `https://www.axiomordo.com${route}`, dateModified: record.modified };
  html = html.replace('</head>', `  <script type="application/ld+json" data-content-date>${JSON.stringify(metadata)}</script>\n</head>`);
  const label = record.locale === 'es' ? 'Última actualización' : 'Last updated';
  const markup = `<p class="content-updated" data-content-date>${label}: <time datetime="${record.modified}">${displayDate(record.modified, record.locale)}</time>.</p>`;
  if (!html.includes('</h1>')) throw new Error(`Missing heading for content date: ${file}`);
  html = html.replace('</h1>', `</h1>\n          ${markup}`);
  writeFileSync(file, html);
}
