import { parse } from "parse5";
import { decodeHTML } from "entities";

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
 *  - "immediate" counts only next to outcome nouns. This is a conservative
 *    English-language review aid, not a complete multilingual semantic audit.
 */

export const ABSOLUTE_TERMS = [
  /\bguarantee(?:s|d)?\b/i, /\b100\s?%/i, /\balways\b/i, /\bnever\b/i,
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

// Only a nearby epistemic hedge can qualify a descriptive absolute. Purchase
// conditions, deadlines and unrelated qualifiers never exempt a promise.
const LOCAL_HEDGE = /\b(?:typically|usually|generally|may|might|could|often)\s+(?:\w+\s+){0,2}$/i;
const NEGATED_PROMISE = /\b(?:does not|do not|not|without|no|neither)\s+(?:\w+\s+){0,5}(?:guarantee|guarantees|guaranteed|promise|promises)\b/i;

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

export const decodeEntities = decodeHTML;

/** Extract text with an HTML parser; this is not a markup sanitizer. */
export function visibleText(html) {
  const parts = [];
  const excluded = new Set(['script', 'style', 'noscript', 'svg', 'template']);
  function walk(node) {
    if (excluded.has(node.tagName)) return;
    if (node.nodeName === '#text') parts.push(node.value);
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(parse(html));
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/** Sentence units for claim detection: include short promises, split at . ! ? boundaries. */
export function splitSentences(text) {
  return text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
}

/**
 * Unqualified absolute-claim sentences in a block of visible text.
 * Returns [{ sentence, term }] — one entry per offending sentence.
 */
export function unqualifiedClaims(text) {
  const out = [];
  for (const sentence of splitSentences(text)) {
    const clauses = quotedProbe(sentence).split(/;|,?\s+\b(?:but|however|yet)\b\s+|\band\s+(?=(?:we|our|it|they|you|the|this|guarantee|guarantees|always|never)\b)/i);
    let offending;
    for (const clause of clauses) {
      // A denial governs only its clause, never a subsequent assertion.
      if (NEGATED_PROMISE.test(clause)) continue;
      for (const term of ABSOLUTE_TERMS) {
        for (const match of clause.matchAll(new RegExp(term.source, 'gi'))) {
          if (negatedAbsolute(clause, match.index)) continue;
          if (/^permanent/i.test(match[0]) && /^\s+(?:redirects?|redactions?)\b/i.test(clause.slice(match.index + match[0].length))) continue;
          if (!/guarantee|100/.test(term.source) && LOCAL_HEDGE.test(clause.slice(Math.max(0, match.index - 35), match.index))) continue;
          offending = String(term);
          break;
        }
        if (offending) break;
      }
      if (offending) break;
    }
    if (offending) out.push({ sentence: sentence.trim(), term: offending });
  }
  return out;
}
