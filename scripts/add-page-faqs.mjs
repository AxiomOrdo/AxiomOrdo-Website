import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveLocalPage } from './lib/audit-scope.mjs';
import { addPageFaq, pageFaqs } from './lib/page-faqs.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const config = JSON.parse(readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const owners = new Set();
let staticPages = 0;
let reactPages = 0;
const coverage = [];
// Production can serve this existing directory index ahead of the generated
// rewrite. Update both bodies without changing either route or canonical.
const filesystemCopies = new Map([
  ['/meriden/resources', ['meriden/resources/index.html']],
]);

for (const key of Object.keys(pageFaqs)) {
  const route = key.startsWith('/ao-pdf') ? key + '/' : key;
  const result = resolveLocalPage('https://www.axiomordo.com' + route, dist, config);
  if (!result.file || result.status !== 200) throw new Error('FAQ page could not be resolved: ' + route + ' (' + result.via + ')');
  if (owners.has(result.file)) throw new Error('Duplicate FAQ output file: ' + result.file);
  owners.add(result.file);
  const file = path.join(dist, result.file);
  const before = readFileSync(file, 'utf8');
  const react = key === '/' || key === '/ao-pdf' || key.startsWith('/ao-pdf/');
  const after = react ? before : addPageFaq(before, key);
  if ((after.match(/<section\b[^>]*\bdata-page-faq(?:[\s=>])/g) ?? []).length !== 1) {
    throw new Error('Expected exactly one rendered FAQ: ' + route);
  }
  if (react) ++reactPages;
  else ++staticPages;
  coverage.push({file, before, after});
  for (const copy of filesystemCopies.get(key) ?? []) {
    if (owners.has(copy)) throw new Error('Duplicate FAQ output file: ' + copy);
    owners.add(copy);
    const copyFile = path.join(dist, copy);
    const copyBefore = readFileSync(copyFile, 'utf8');
    const copyAfter = addPageFaq(copyBefore, key);
    if ((copyAfter.match(/<section\b[^>]*\bdata-page-faq(?:[\s=>])/g) ?? []).length !== 1) {
      throw new Error('Expected exactly one rendered FAQ in served copy: ' + copy);
    }
    coverage.push({file: copyFile, before: copyBefore, after: copyAfter});
  }
}
copyFileSync(path.join(root, 'src/lib/page-faq.css'), path.join(dist, 'page-faq.css'));
for (const {file, before, after} of coverage) if (after !== before) writeFileSync(file, after);
console.log('Page FAQs: ' + staticPages + ' static and ' + reactPages + ' React-rendered pages verified.');
