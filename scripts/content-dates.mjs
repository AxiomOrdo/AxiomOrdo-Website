// Substantive content revisions, not build dates or claims of human review.
// 4cbc181: bilingual Signal offer copy, 9 December 2026.
// b315d80 / cfa1628: buyer guidance published 8 December 2026.
// 10 December: reviewed branch repairs to answers, citations and service evidence.
export const signalDates = {
  '/signal': { file: 'signal/index.html', modified: '2026-12-09' },
  '/signal/es/': { file: 'signal/es/index.html', modified: '2026-12-09', locale: 'es' },
  ...Object.fromEntries(['website-checker', 'full-website-review', 'website-not-showing-on-google', 'how-to-improve-my-website', 'why-my-website-isnt-generating-leads', 'ecommerce-website-audit'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-08' }])),
  ...Object.fromEntries(['website-audit-service', 'ai-website-modernisation', 'website-redesign-migration'].map(slug => [`/signal/${slug}`, { file: `signal/${slug}.html`, modified: '2026-12-10' }])),
};

export function isoContentDate(value) {
  const parsed = new Date(`${value} 00:00:00 UTC`);
  if (Number.isNaN(parsed.getTime())) throw new Error(`Invalid documented date: ${value}`);
  return parsed.toISOString().slice(0, 10);
}

export function displayDate(iso, locale = 'en-GB') {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
