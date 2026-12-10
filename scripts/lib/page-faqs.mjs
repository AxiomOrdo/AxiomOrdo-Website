import { readFileSync } from 'node:fs';

export const pageFaqs = JSON.parse(readFileSync(new URL('../../src/lib/page-faqs.json', import.meta.url)));
export const normalizeFaqRoute = route => route.replace(/\/$/, '') || '/';

const escape = value => value.replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[ch]);

export function addPageFaq(html, route) {
  const key = normalizeFaqRoute(route);
  const items = Object.hasOwn(pageFaqs, key) ? pageFaqs[key] : null;
  if (!items || /<section\b[^>]*\bdata-page-faq(?:[\s=>])/.test(html)) return html;
  const heading = key === '/signal/es' || key.startsWith('/signal/es/') ? 'Preguntas frecuentes' : 'Frequently asked questions';
  const rows = items.map(([question, answer]) => '<div><dt>' + escape(question) + '</dt><dd>' + escape(answer) + '</dd></div>').join('');
  const box = '<section class="ao-page-faq" data-page-faq="true" aria-labelledby="ao-page-faq-title"><h2 id="ao-page-faq-title">'
    + heading + '</h2><dl>' + rows + '</dl></section>';
  const main = html.toLowerCase().lastIndexOf('</main>');
  if (main < 0) throw new Error('FAQ target has no closing main: ' + route);
  const head = html.toLowerCase().indexOf('</head>');
  if (head < 0 || head >= main) throw new Error('FAQ target has no closing head: ' + route);
  return html.slice(0, head) + '<link rel="stylesheet" href="/page-faq.css">' + html.slice(head, main) + box + html.slice(main);
}

// A live directory index can take precedence over a configured rewrite.
export const pageFaqFilesystemCopies = new Map([
  ['/meriden/resources', ['meriden/resources/index.html']],
]);
