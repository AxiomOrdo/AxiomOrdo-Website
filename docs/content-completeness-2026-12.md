# Content completeness programme — 8 December 2026

Packet: `WEBSITE-CONTENT-COMPLETENESS`. Lifecycle: EXECUTION.
Scope: replace generic "route scope" placeholders on the pages a buyer uses to
verify the work, and make an explicit keep / consolidate / retire decision for
the older generic routes that remain.

This document records what was authored, where the facts came from, and what is
still a placeholder. It does not create a claim of client outcomes, certification
or production verification beyond the checks listed at the end.

## What changed

Twenty routes that previously served the fallback "Route scope" copy, or an
empty card grid, now render an authored document from
`scripts/site-content/*.mjs`. The prerenderer (`scripts/prerender-architecture.mjs`)
renders those documents as semantic sections, tables, callouts and related-route
links. The page template gained a `.doc` stylesheet block for that content.

Authored routes:

| Route | Priority | What it now contains |
| --- | --- | --- |
| `/company/methodology` | 2 | Evidence collection, page selection, scoring areas and points, manual review, uncertainty, a worked example from the published example report, corrections |
| `/company/authority-policy` | 4 | Source hierarchy, verification steps, conflicting sources, review responsibilities, correction procedure, worked example |
| `/trust` | 3 | Trust index, how the pages are written, known gaps |
| `/trust/security` | 3 | Controls by product, headers, access and change control, certifications not held, disclosure route |
| `/trust/data-handling` | 3 | Data, location, retention and notice by service; rights; known gaps |
| `/trust/availability` | 3 | Delivery commitments by service, incident communication, dependencies, support route |
| `/trust/subprocessors` | 3 | Providers, purpose, location and notes |
| `/trust/ai-governance` | 3 | Where AI appears, human review, claims not made |
| `/trust/responsible-disclosure` | 3 | What to report, how, what happens, good-faith position |
| `/resources` | 5 | Curated index with dates, authors and what is not published |
| `/resources/insights` | 5 | The four published articles with dates and authors |
| `/resources/guides` | 5 | Published guides, audience and review dates |
| `/resources/tools` | 5 | Thirteen AO-PDF workflows with limits, Signal checker, PSC checklist |
| `/resources/case-studies` | 1 | AO-CS-001 with problem, starting position, work, observed result and limitations |
| `/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/` | 5/6 | Four-week plan with outputs and limits |
| `/platforms/meriden` | 6 | Current offers, deliverables, scope and exclusions |
| `/meriden/ai-governance` | 6 | Six governance areas, offers, worked sequence, limits |
| `/meriden/management-systems` | 6 | Review areas, outputs, templates, worked example |
| `/solutions/audit-assurance` | 7 | Kept as a bounded capability delivered through current offers; not a statutory audit service |
| `/solutions/evidence-provenance` | 7 | Provenance definition, records by work type, worked example, what it does not prove |

## Keep / consolidate / retire decisions

| Route(s) | Decision | Reason |
| --- | --- | --- |
| `/resources/regulatory-briefings`, `/resources/research`, `/resources/documentation`, `/resources/glossary` | Retire | No published material existed. Removed from `public/sitemaps/resources.xml`, permanently redirected to `/resources`, and removed from the hub cards and fallback navigation. |
| `/resources/insights`, `/resources/guides`, `/resources/tools`, `/resources/case-studies` | Keep and author | Real items exist behind each. |
| `/platforms/meriden` | Keep and author | Current offers are real and are maintained on both sites; the page now states what each offer produces. |
| `/meriden/ai-governance`, `/meriden/management-systems` | Keep and author | Both map to current Meriden work (pilot, review, templates, guide). Duplication is avoided by linking to the exact Meriden pages rather than restating the shop. |
| `/solutions/audit-assurance` | Consolidate | AxiomOrdo does not offer statutory audit or certification. The page now states that and routes to the Meriden readiness review and Signal instead of implying a separate consulting practice. |
| `/solutions/evidence-provenance` | Keep and author | It is the method behind Signal and Meriden work, with a worked example. |
| `/meriden/psc-checklist`, `/meriden/ai-readiness-pilot`, `/meriden-compliance/insights*` | Unchanged redirects | Already redirect to exact Meriden addresses. The case study documents that migration. |
| `/industries/*`, `/solutions/regulatory-intelligence`, `/solutions/authority-mapping`, `/solutions/compliance-decision-support`, `/solutions/management-system-implementation`, `/solutions/regulatory-data-interoperability`, `/company/governance`, `/company/partners` | Still generic | Not in this packet. They continue to serve the route-scope fallback and need the same keep/consolidate/retire treatment before authoring. |

## Sources used

- `public/signal/index.html` and the Signal intent pages — offer, prices, page
  limits, delivery target, correction/refund wording, Spanish option.
- `public/signal/sample-report.html` — rubric version and hashes, five scoring
  areas and points, priority thresholds, page-selection and scope statements,
  the robots.txt and canonical findings used in worked examples.
- `src/lib/corporate-notices.json` — company identity, privacy, cookies,
  retention limitations, ICO complaint route.
- `apps/aopdf/legal/privacy.md`, `apps/aopdf/app/limits/page.tsx`,
  `apps/aopdf/lib/pdf-tools.ts`, `apps/aopdf/governance/hardening-matrix.md` —
  local processing, analytics fields, 13 workflows, limits.
- `vercel.json` — response headers, redirects, rewrites.
- `public/meriden/*` and `public/meriden/MERIDEN_LAUNCH_COPY_PACK.md` — PSC
  checklist, readiness review deliverables, pilot terms, shop.
- `public/articles/*.html`, `public/signal/fire-risk-assessment-five-employee-rule.html`
  — publication dates, authors, article subjects.
- `tests/meriden-migration.test.mjs` and `README.md` — the six redirect pairs
  used in case study AO-CS-001.

## Claims deliberately not made

- No client case study, client name or client outcome is published. AO-CS-001 is
  labelled an internal consolidation project.
- No ISO/IEC 27001, SOC 2 or Cyber Essentials certification is claimed.
- No third-party penetration test is claimed.
- No uptime SLA, status page or response-time commitment is claimed.
- No ranking, traffic or revenue result is claimed for the Meriden migration.
- Document Assurance is described as unavailable, not as a live service.
- Ordo Signal's free-check input retention and its missing standalone privacy
  notice are stated as gaps rather than filled with an assumption.

## Remaining gaps

- Signal still needs a standalone privacy notice; the data handling page links
  to the corporate notice and the checkout terms in the meantime.
- Verified Vercel log retention remains unpublished.
- The generic industry and remaining solution routes still use the fallback.
- `/architecture/index.html` (the older template, not the route source) still
  lists the retired resource sections; the redirects cover the links.

## Local verification

```sh
npm ci
node scripts/prerender-architecture.mjs
node --test tests/priority-content.test.mjs
node --test tests/meriden-canonical.test.mjs tests/meriden-migration.test.mjs \
  tests/signal-precision.test.mjs scripts/activate-signal-portal.test.mjs \
  tests/company-footers.test.mjs tests/da-login-routing.test.mjs
npm run build:site
```

The authored-page test checks every route for an exact h1, canonical, owner,
review date, scope line, each authored section heading, resolved internal links,
absence of placeholder copy and absence of executable markup. It also checks the
retirement decision and the trust-page gap statements.

Known unrelated failure at the time of writing: `tests/armed-forces-discount.test.mjs`
expects `src/App.tsx` to contain a link to `/armed-forces-discount.html`, which
is absent from the base commit. This work did not change that file.

## Corrections following live Signal review — 8 December 2026

The owner confirmed that he currently reviews every report. The methodology,
authority policy and AI-governance page now state that practice without promising
review before delivery. The live self-serve pipeline sends the buyer attachment
and Sales BCC automatically, without an operator-approval gate. The £297 purchase
terms exclude a contracted human-review service; separately commissioned review
requires its own scope. No delivery logic or purchase contract was changed.

The 60% grade threshold is verified rubric-weight coverage, not points earned.
Source: Signal `products/ordo_signal/score.py`, coverage-floor check, and
`products/ordo_signal/rubrics/rubric.v1.json`.

The free-check disclosure now includes Google authentication, the verified email,
a derived account identifier, sessions and check history. Source: Signal
`signal_portal/views.py` callback and `signal_portal/providers.py` openid/email
configuration. Named providers include Google sign-in, Stripe Checkout and Resend
report delivery. The provider table does not invent provider retention periods or
processing locations. Source: the deployed Signal integration and verified live
checkout-to-email delivery. The existing standalone privacy-notice gap remains
explicit; these corrections do not claim to close it.
