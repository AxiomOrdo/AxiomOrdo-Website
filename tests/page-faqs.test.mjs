import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const hasBox = content => /<section\b[^>]*\bdata-page-faq(?:[\s=>])/.test(content);

test('page FAQ registry contains 95 exact corporate paths and distinct, bounded questions', () => {
  const faqs = JSON.parse(read('src/lib/page-faqs.json'));
  assert.equal(Object.keys(faqs).length, 95);
  const questions = [];
  for (const [path, items] of Object.entries(faqs)) {
    assert.match(path, /^\/(?:[a-z0-9./-]*)$/);
    assert.ok(!path.startsWith('/da'), path);
    assert.ok(items.length >= 1 && items.length <= 2, path);
    for (const [question, answer] of items) {
      assert.ok(question.endsWith('?') && answer.length > 30 && answer.length <= 320, path);
      questions.push(question.toLowerCase());
    }
  }
  assert.equal(new Set(questions).size, questions.length);
  assert.match(faqs['/signal/website-checker'][0][1], /50/);
  assert.match(faqs['/ao-pdf/tools/compress'][0][1], /may not|might not|not always/);
});

test('static FAQ renderer preserves main HTML and inserts exactly one localized box', async () => {
  const { addPageFaq } = await import('../scripts/lib/page-faqs.mjs');
  const before = '<!doctype html><html><head><title>Keep</title></head><body><main><h1>Keep</h1><p>Body</p></main><footer>Keep</footer></body></html>';
  assert.equal(addPageFaq(before, '/not-covered'), before);
  const en = addPageFaq(before, '/signal/website-checker');
  const es = addPageFaq(before, '/signal/es/');
  assert.ok(hasBox(en));
  assert.ok(hasBox(es));
  assert.match(es, /Preguntas frecuentes/);
  assert.match(en, /<h1>Keep<\/h1><p>Body<\/p><section/);
  assert.match(en, /<\/section><\/main><footer>Keep/);
  assert.equal(addPageFaq(en, '/signal/website-checker'), en);
  assert.doesNotMatch(en, /FAQPage|<script/);
  assert.throws(() => addPageFaq('<main>Broken', '/signal/website-checker'), /main/i);
  assert.throws(() => addPageFaq('<main>Broken</main>', '/signal/website-checker'), /head/i);
});

test('build and both React entry points include the FAQ without client-only injection', () => {
  assert.match(JSON.parse(read('package.json')).scripts['build:site'], /add-page-faqs\.mjs.*check-claims\.mjs/);
  assert.match(read('src/homepage/ConversionHome.tsx'), /<PageFaq\s+route="\/"\s*\/>/);
  assert.match(read('apps/aopdf/app/tools/\u005bslug\u005d/page.tsx'), /<PageFaq route=\{\`\/ao-pdf\/tools\/\$\{tool\.slug\}\`\}/);
});

test('AO-PDF can compile the FAQ using only its own React install and older JS lib target', () => {
  const component = read('apps/aopdf/components/page-faq.tsx');
  assert.match(component, /\.\.\/\.\.\/\.\.\/src\/lib\/page-faqs\.json/);
  assert.doesNotMatch(component, /Object\.hasOwn\(/);
  assert.match(read('apps/aopdf/app/tools/[slug]/page.tsx'), /@\/components\/page-faq/);
});

test('FAQ copy passes the same claim detector used on the published site', async () => {
  const { unqualifiedClaims, visibleText } = await import('../scripts/lib/claims.mjs');
  const { addPageFaq, pageFaqs } = await import('../scripts/lib/page-faqs.mjs');
  for (const route of Object.keys(pageFaqs)) {
    const fixture = addPageFaq('<!doctype html><html><head></head><body><main><p>Sample page.</p></main></body></html>', route);
    assert.deepEqual(unqualifiedClaims(visibleText(fixture)), [], route);
  }
});

test('a live directory index and the generated Meriden resources rewrite both receive the FAQ', async () => {
  const { addPageFaq, pageFaqFilesystemCopies } = await import('../scripts/lib/page-faqs.mjs');
  const source = read('public/meriden/resources/index.html');
  const script = read('scripts/add-page-faqs.mjs');
  assert.deepEqual(pageFaqFilesystemCopies.get('/meriden/resources'), ['meriden/resources/index.html']);
  assert.match(script, /pageFaqFilesystemCopies\.get\(key\)/);
  const html = addPageFaq(source, '/meriden/resources');
  assert.equal((html.match(/data-page-faq="true"/g) ?? []).length, 1);
  assert.match(html, /Which Meriden resources can I start with\?/);
  assert.match(html, /https:\/\/www\.axiomordo\.com\/meriden\/resources/);
});
