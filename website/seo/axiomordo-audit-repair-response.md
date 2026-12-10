# AxiomOrdo audit repair response

Audit: os-769b77a67413, 9 December 2026, rubric 2.1.0. Implementation: 10 December 2026, based on Arena commit `170327bc656639d88903e13a645f3d634044cb9f`.

## Changes against the seven findings

| Finding | Implemented response | Evidence and limit |
| --- | --- | --- |
| 01 Claim limits | Fixed the detector's timing/condition/disclaimer bypasses, including short and inflected guarantees. Every retained exception has a classification, rationale and exact built-file list. Moved wording and unreviewed exceptions fail. Removed immediate-access, blanket privacy and unsupported comparative wording from retained checklist pages. | `scripts/lib/claims.mjs`, `scripts/check-claims.mjs`, `seo/claims-baseline-os-769b77a67413.json`. Thirty distinct phrases across the complete build are reviewed exceptions: policies, explicit exclusions, bounded technical statements and labelled examples. This is not a claim that thirty marketing promises are acceptable. |
| 02 Original sources | Added the original IOGP source beside the safeguard discussion on the in-scope audit-assurance page; added Google's redirect guidance beside the migration explanation. | `/solutions/audit-assurance`, `/signal/website-redesign-migration`. Existing migration redirects remain intact. The retained legacy article citation is not counted as a repair of its Meriden destination. |
| 03 Quantified evidence | Connected two Signal service pages to the existing six-route internal migration case study. Added the six exact destination mappings and a link to the recorded implementation. Explained that both URL forms yield twelve rules, and that this does not measure rankings, enquiries or revenue. | `/signal/website-audit-service`, `/signal/website-redesign-migration`, `/resources/case-studies`; migration commit `6e278177e671b5bb4e458c10a32f0767a62a8ad2` and `tests/meriden-migration.test.mjs`. Internal implementation evidence, not a client testimonial or an audit performance guarantee. |
| 04 Direct answers | Retained Arena's two clearer answers and added a question-led migration example with a short list and traceable evidence. | Signal audit, modernisation and migration pages. No blanket FAQ insertion on unrelated pages. |
| 05 Dates | Eleven Signal landing/guidance pages now expose visible update dates and matching WebPage metadata from one record. Authored guidance's sitemap and structured dates derive from its content record; subsequent changes have a separate update date and preserve the prior review date. | `scripts/content-dates.mjs`, `scripts/sync-content-dates.mjs`, `scripts/prerender-architecture.mjs`. Dates come from substantive commits or the changes made in this branch, not the build clock. The December 9 bilingual offer update supersedes Arena's stale December 4/6 dates. No new human-review claim is invented. |
| 06 Business identity | Preserved verified organisation links. The measurement now counts company profile URLs rather than repository citations, Person sameAs or separate Companies House officers pages. | Four supported company profiles in the built scope. URL shape and schema type checks are not a live ownership verifier. |
| 07 Knowledge hub | Preserved Arena's resources links in the homepage article section and footer. | Both links are present in built HTML and usable at mobile and desktop widths. |

## Verification fixes

- The TSV reader accepts LF and CRLF, validates rows and uses the explicit Yes/No HTML-assessed field. The original ledger remains 109 discovered / 104 assessed.
- The local resolver processes explicit redirects before local copies, resolves named rewrite parameters, preserves configured error responses, detects redirect loops and leaves external/unbuilt pages unmeasured. It never substitutes the homepage for missing output.
- JSON output includes a per-URL coverage record, final URL, redirect chain, file, inferred status and resolution reason. It is a local diagnostic, not a live crawl or a replacement Signal score.
- The claims gate checks each assertion rather than clearing a sentence because it contains `within`, `when` or an unrelated disclaimer. It remains a conservative English-language review aid, not a complete semantic or multilingual checker.
- CI includes the scope, claims and date tests, and triggers on their scripts, baseline and date records.
- The existing breadcrumb browser fixture used a Unix-only path separator. Its identical failure was reproduced on the control checkout, then corrected to use the platform separator without weakening its path containment check.

## Reproduction

Verification completed on 10 December 2026: 113/113 root site tests passed in a serial run; 9/9 AO-PDF telemetry/history/assurance checks passed; AO-PDF static export and the combined marketing-site build passed. Eight changed or related pages were checked at 390px and 1440px with no horizontal document overflow or JavaScript page errors. Mobile screenshots of the dates and evidence table were inspected. `git diff --check` passed.

Run the normal build in the Linux CI environment, then the audit checks:

```sh
npm run build
node --test --test-concurrency=1 tests/*.test.mjs scripts/activate-signal-portal.test.mjs
node scripts/measure-audit.mjs --json audit-measurements.json
```

Local Windows verification built AO-PDF separately with Prisma generated, the system CA enabled for font fetching, and legal Markdown normalized to LF to match Linux checkout behavior. Its static output was then included in `npm run build:site`. No AO-PDF product source or legal wording was changed.

The complete local build resolves 95 of the original 104 assessed URLs. Nine DA URLs are configured to return holding/error responses and are explicitly unmeasured. The original report saw a different deployed state. Do not compare ratios without reporting that changed coverage. The numeric-token metric includes dates and identifiers and is explicitly labelled as not proof of service evidence.

## Acceptance boundary

The branch implements the review's code and content fixes. It does not change DA availability, modify the Meriden repository, deploy production or claim an improved audit score. A same-rubric Signal rerun against the deployed revision is still needed to close the original audit formally. The PDF lists ten original claim hits in aggregate but does not identify their sentences; the reviewed exception register is traceable local evidence, not an invented mapping to those ten hits.

Sources checked for the new citations on 10 December 2026:

- IOGP Report 459-1: https://idms.iogp.org/Documents/1084
- Google Search Central, redirects: https://developers.google.com/search/docs/crawling-indexing/301-redirects
