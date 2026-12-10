import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parse } from 'parse5';
import { signalDates, displayDate } from './content-dates.mjs';

export function updateContentDates(html, route, record) {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const edits = [];
  let head;
  let heading;
  function walk(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
    const location = node.sourceCodeLocation;
    if (node.tagName === 'head') head = location;
    if (node.tagName === 'h1' && !heading) heading = location;
    if (node.tagName === 'script' && attrs.type === 'application/ld+json') {
      const value = JSON.parse((node.childNodes ?? []).map(n => n.value ?? '').join(''));
      if (value['@type'] === 'WebPage' && value.dateModified) edits.push({ start: location.startOffset, end: location.endOffset, text: '' });
    }
    if (node.tagName === 'p' && Object.hasOwn(attrs, 'data-content-date')) edits.push({ start: location.startOffset, end: location.endOffset, text: '' });
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(document);
  if (!head?.endTag || !heading?.endTag) throw new Error(`Missing explicit head or heading for content date: ${route}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.modified)) throw new Error('Invalid content date');
  const metadata = { '@context': 'https://schema.org', '@type': 'WebPage', url: `https://www.axiomordo.com${route}`, dateModified: record.modified };
  const json = JSON.stringify(metadata).replace(/</g, '\\u003c');
  const label = record.locale === 'es' ? 'Última actualización' : 'Last updated';
  edits.push({ start: head.endTag.startOffset, end: head.endTag.startOffset, text: `<script type="application/ld+json" data-content-date>${json}</script>` });
  edits.push({ start: heading.endOffset, end: heading.endOffset, text: `<p class="content-updated" data-content-date>${label}: <time datetime="${record.modified}">${displayDate(record.modified, record.locale)}</time>.</p>` });
  // Source offsets preserve every unrelated byte (including executable scripts).
  for (const edit of edits.sort((a, b) => b.start - a.start)) html = html.slice(0, edit.start) + edit.text + html.slice(edit.end);
  return html;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [route, record] of Object.entries(signalDates)) {
    const file = `public/${record.file}`;
    writeFileSync(file, updateContentDates(readFileSync(file, 'utf8'), route, record));
  }
}
