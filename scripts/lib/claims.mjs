/**
 * Shared rule for Ordo Signal audit finding 01 — unqualified absolute claims.
 *
 * Used by scripts/measure-audit.mjs (the ratio) and scripts/check-claims.mjs
 * (the build gate) so the two can never disagree. The audit's own counter is
 * not published; the strictness notes live in measure-audit's output.
 *
 * Corrections applied here are principle-based, not result-tuned:
 *  - "Gate Zero" is a product name: bare "zero" only counts when it
 *    quantifies a shortfall noun (zero risk, zero downtime, …).
 *  - "permanent redirect" / "Permanent Redaction" are defined technical
 *    vocabulary, not promises.
 *  - Quoted material is not the site's own assertion.
 *  - A sentence that withholds a promise ("does not guarantee …") is the
 *    opposite of a claim; an explicitly negated absolute ("is not an
 *    unlimited crawl") is a boundary.
 *  - "immediate" counts only next to outcome nouns; Spanish boundary words
 *    are recognised because the site is bilingual (Spanish absolute
 *    detection remains narrower than English — noted in the harness).
 */

export const ABSOLUTE_TERMS = [
  /\bguaranteed?\b/i, /\b100\s?%/i, /\balways\b/i, /\bnever\b/i,
  /\bbest\b(?![- ]practice)/i, /\bfastest\b/i, /\beasiest\b/i, /\bsimplest\b/i,
  /\bseamless(ly)?\b/i, /\beffortless(ly)?\b/i, /\binstant(ly)?\b/i,
  /\bimmediately\b/i,
  /\bimmediate\s+(?:results?|access|delivery|deployments?|response|relief|value|returns?|fix(?:es)?|solutions?|benefits?)\b/i,
  /\bcompletely\b/i, /\btotally\b/i, /\bfully\b/i,
  /\bforever\b/i, /\bpermanent(ly)?\b/i, /\bunlimited\b/i,
  /\bzero\s+(risk|downtime|failures?|compromises?|exceptions?|breaches|latency)\b/i,
  /\bworld-class\b/i, /\bindustry-leading\b/i, /\bunrivalled\b/i,
  /\bunmatched\b/i, /\bbulletproof\b/i, /\bironclad\b/i, /\bfuture-proof\b/i,
  /\bturnkey\b/i, /\bno[- ]risk\b/i, /\bno doubt\b/i, /\bflawless(ly)?\b/i,
];

export const BOUNDARY_QUALIFIER =
  /\b(up to|typically|usually|generally|wherever|depends?|subject to|for example|such as|in most|may|might|could|depending|as of|around|about|approximately|roughly|often|when|if|within|no longer|not yet|not always|pudo|puede|podría|requiere|hasta|depende|generalmente|normalmente|aproximadamente|cuando)\b/i;

/* A sentence that explicitly withholds a promise is the opposite of a claim
 * (e. "does not guarantee that a pilot succeeds"). Only the
 * guarantee/promise/assure family is treated this way; absolute statements
 * about our own behaviour ("never stores …") still count. */
export const DISCLAIMER =
  /\b(?:does\s+not|do\s+not|not|without|no(?!\s+doubt))\b[^.]*\b(?:guarantee|promise|assur)\w*\b/i;

/* An explicitly negated absolute is a boundary, not a claim: the ~30 chars
 * before the term must not end in a governing not/no (e. "is not an
 * unlimited crawl"). */
export function negatedAbsolute(sentence, index) {
  const prefix = sentence.slice(Math.max(0, index - 30), index);
  return /\b(?:not|n'?t|no|without)\b(?:\s+\w+){0,3}\s*$/.test(prefix);
}

/* Quoted material is not the site's own assertion: terms inside a quoted
 * span (sample reports quoting anti-patterns, for example) do not count. */
export function quotedProbe(sentence) {
  return sentence.replace(/(^|\s)(['"])([^'"]{2,})\2(?=\s|$|[.,;:])/g, "$1 ");
}

export function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

/** Visible text of an HTML document: no scripts, styles, SVG or comments. */
export function visibleText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ").trim();
}

/** Sentence units for claim detection: >15 chars, split at . ! ? boundaries. */
export function splitSentences(text) {
  return text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 15);
}

/**
 * Unqualified absolute-claim sentences in a block of visible text.
 * Returns [{ sentence, term }] — one entry per offending sentence.
 */
export function unqualifiedClaims(text) {
  const out = [];
  for (const sentence of splitSentences(text)) {
    const probe = quotedProbe(sentence);
    const termIndex = ABSOLUTE_TERMS.findIndex((re) => re.test(probe));
    if (termIndex < 0) continue;
    const term = ABSOLUTE_TERMS[termIndex];
    if (/permanent/.test(String(term)) && /\b(?:redirects?|redirected|redirecting|redactions?|redacting)\b/i.test(sentence)) continue;
    if (BOUNDARY_QUALIFIER.test(sentence)) continue;
    if (DISCLAIMER.test(sentence)) continue;
    const match = probe.match(term);
    if (match && negatedAbsolute(probe, match.index ?? 0)) continue;
    out.push({ sentence: sentence.trim(), term: String(term) });
  }
  return out;
}
