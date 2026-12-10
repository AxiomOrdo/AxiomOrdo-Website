# Handover: running the same audit-fix on a different site

Written 9 December 2026, after closing all six Ordo Signal findings on
`AxiomOrdo/MeridenCompliance` (PR #61). This note is for the next site, in its own repo
and its own chat. It is deliberately repo-agnostic: the six findings are generic, the
method is generic, the file names are not.

---

## A. Paste this into the new chat

> Here is an SEO/content audit for `<site>`: `<file>`. The repo is `<org/repo>`, checked out
> at `~/<repo>`, and I want the work done on branch `<branch>`.
>
> Read the audit and then, **before changing anything**:
>
> 1. Build the site locally and measure it yourself. Reproduce each ratio the audit reports
>    against your own build, and say where your counter is stricter or looser than theirs.
>    A number you produced is worth more than a number you quoted.
> 2. Write a fix plan as tickets mapped one-to-one onto the audit's findings, with the
>    files each ticket touches, how it will be verified, and the risks. Show me the plan.
>    Do not edit source until I approve it.
> 3. Implement one ticket per commit, each green on its own, and after each ticket report
>    the measured ratio it was meant to move.
> 4. Prefer one component or one data file that fixes many pages over N page edits. Say
>    which finding is structural and which is genuinely per-page.
> 5. Where a fix needs a fact I do not have, ask me. Never invent a number, a client, a
>    percentage, a certification, a profile URL or a review date.
> 6. Every gate you add must fail the build, not warn. A check that has never failed has
>    never been tested.
>
> At the end I want: the five ratios measured on the branch point and on the finished
> branch under identical rules; a note in the audit's own numbering mapping each finding
> to its evidence; and a pull request.

Then attach **B**, and answer **D** before the work starts rather than halfway through.

## B. What to attach

| Thing | Why it matters |
| --- | --- |
| The audit report | The findings, the rubric version, the audit ID, and the exact ratios. Without it the tickets are guesses. |
| Repo path + branch name | Plus whether the branch exists yet or should be created, and whether `main` is protected. |
| `AGENTS.md` / contributing rules | Mine said write only `website/**`, run `npm run validate:repo` before handoff. Ignoring that wastes a whole pass. |
| Brand / theme / voice reference | Not to restyle with — to know which words and visual decisions are already settled. Mine explicitly said the live palette was a reference, not a recolouring brief, which saved a pointless diff. |
| Any "do not touch" list | Mine: the 28/28 Access area, and a patch file containing a credential URL. |

## C. The method, so the new session does not re-derive it

**1. Measure before you claim.** Build, then write a small script that walks the sitemap and
applies one rule per finding. Keep it in `scripts/` and run it before and after. This is the
single highest-value artefact: it turns "I improved the site" into a table.

Portable example: `scripts/measure-audit.mjs` in this repo (needs only `dist/sitemap.xml`,
`parse5`, and the claims module). Change the unit list and the routes and it runs anywhere.

**2. Run the control.** Check the branch point out into a scratch worktree, install, build,
and run the same script. Without that column you are comparing your
strictness against their strictness, and you will either oversell or apologise for nothing.
In this repo the control showed my claim detector was twice as strict as the audit's and my
question rule four times stricter — which changed how the result had to be phrased.

**3. Rule out the boring explanations for a bad ratio.** In this repo, "39 unqualified
claims" was one phrase repeated by nine components, and "no dates" was a capability that
existed for articles only. Finding the root cause first is the difference between six
commits and six hundred edits.

**4. Gates over eyeballs.** Two scripts carried the whole job:
`check-claims.mjs` (does every promise sentence carry its own boundary?) and `check-facts.mjs`
(does every published figure still match the record that governs it?).
Both wired into the build, so a stale number fails CI instead of shipping.

**5. Report the denominator honestly.** The quantified-evidence ratio moved 3.3 → 8.2 under
one rule, but the same pass grew the corpus by 29%, so the ratio understated the change and
the audit's own stricter tokeniser may score it lower still. Say that in the PR body, not in
a footnote.

**6. Write the response note in the auditor's numbering.** Finding 01 → what changed → where
→ how it is checked → what is still open. That document is what a re-audit gets compared
against, and it is the only place a caveat belongs.

## D. Questions to settle before the work starts

1. **Corroborating profiles.** Which public records exist, with exact URLs? Companies House,
   trade directory, LinkedIn company page, Google Business Profile. A `sameAs` entry is an
   assertion — one guessed URL undoes the finding.

2. **Date policy.** Retrospective owner sign-off so pages can say "Reviewed <date>", or
   "last updated" from git history, with "reviewed by" only where a record exists? Ask; do
   not decide. A fabricated review date in a plan about false claims is self-defeating.

3. **Evidence depth.** Spec tables only, or specs plus worked examples with labelled
   illustrative figures? The second is better for the score and needs explicit permission,
   because the figures are invented shapes, not client data.

4. **What counts as a claim.** Agree the term list and the boundary qualifiers before
   writing the gate, or you will spend a pass arguing with your own regex.

## E. Pitfalls bank

- **The sitemap is not the public site.** Mine listed 99 routes; `dist/` had 103. The four
  extra were private (`/account`, `/orders`, `/commerce-*`) and must be excluded from every
  scan, or you will "fix" a page no buyer sees.

- **Check the baseline test status first.** Five tests failed before I started. Know that
  number on day one or you will own five failures you did not cause.

- **A claim gate flags policy denials.** "No guarantee of updates" trips the same rule as
  "guaranteed updates". Reword; do not exempt.

- **Astro (and similar) frontmatter is order-sensitive** — imports before any use; constants
  used in JSON-LD declared above it.

- **A `*/` inside a `//` comment** (e.g. a glob path) parses as an unterminated block
  comment. Caught me once.

- **Do not tune the counter after seeing the result.** Widen a unit list only if it was
  wrong in principle, and re-run the control build when you do.

- **`node --test` over a whole suite can blow past a 5-minute timeout.** Run targeted files,
  or the sweep excluding browser tests.

- **Long builds and dev servers belong in background processes**, not in a bash call that
  will be cut off.

## F. What "done" looked like here

- Six commits, one per ticket, each building green.
- Zero unqualified claims; 99/99 pages with a corroborated organisation node, a date, and a
  question answered in a list.
- Density 2.5× under one consistent rule, with the caveat published rather than buried.
- Two gates in the build, four new regression tests.
- A response note in the audit's numbering, and a PR that states what it does not do.
