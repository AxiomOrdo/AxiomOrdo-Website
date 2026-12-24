// Substantive content revisions, not build dates or claims of human review.
// 4cbc181: bilingual Signal offer copy, 9 December 2026.
// b315d80 / cfa1628: buyer guidance published 8 December 2026.
// 10 December: reviewed branch repairs and page-specific FAQ copy.
export const signalDates = {
  ...Object.fromEntries(['full-website-review', 'ecommerce-website-audit', 'website-audit-service'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-24' }])),
  '/signal': { file: 'signal/index.html', modified: '2026-12-24' },
  '/signal/es/': { file: 'signal/es/index.html', modified: '2026-12-24', locale: 'es' },
  ...Object.fromEntries(['how-to-improve-my-website'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-10' }])),
  ...Object.fromEntries(['ai-website-modernisation', 'website-redesign-migration'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-10' }])),
  ...Object.fromEntries(['website-checker', 'why-my-website-isnt-generating-leads', 'website-not-showing-on-google'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-12' }])),
};

export function isoContentDate(value) {
  const parsed = new Date(`${value} 00:00:00 UTC`);
  if (Number.isNaN(parsed.getTime())) throw new Error(`Invalid documented date: ${value}`);
  return parsed.toISOString().slice(0, 10);
}

export function displayDate(iso, locale = 'en-GB') {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
