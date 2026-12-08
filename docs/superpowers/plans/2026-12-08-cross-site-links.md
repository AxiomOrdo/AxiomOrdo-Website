# Cross-site linking Implementation Plan

> For agentic workers: use superpowers:executing-plans. Execute the authorised tasks continuously; obtain one independent final review. The owner approved design and live verification.

Goal: consistent reciprocal brand navigation and relevant deep links across seven named sites.
Architecture: small destination configuration per repository, native footer components for React/Astro, deterministic static markup for HTML pages. Match each brand's existing CSS; no cross-origin runtime dependency.
Tech stack: React/Vite, Next static export, Astro, HTML/CSS, Django templates if the public Signal app needs a link.
Spec: C:/Users/AxiomOrdo/Downloads/AxiomOrdo-cross-site-linking-design.md (approved).

## Global constraints
- Preserve branding, legal content, current canonical routes and original service-status disclosures.
- No marketing links in checkout forms, private customer documents, downloaded reports or emails.
- Preserve billing links, authentication, data and contracts. No product activation or new infrastructure.
- Canonical destinations: AxiomOrdo root; Meriden root; /signal; /ao-pdf/; /da availability; gate-zero.tech; ards.axiomordo.com.

## Review focus
- Hydrated React and static HTML must agree; avoid duplicated sections and self-links.
- Mobile wrap, keyboard focus, adequate contrast and descriptive labels.
- Unavailable Document Assurance / enquiry-only Gate Zero must not appear newly activated.
- Legal/privacy links and customer journey must survive.
- Deep links should resolve and be relevant; no inferred endorsement/certification.

## Tasks
- [ ] AxiomOrdo repository: src/lib network data, shared React navigation for homepage/SPA and apps/aopdf/components/footer.tsx; deterministic static footer/context links via scripts/complete-company-footers.mjs; public Signal and DA status pages included. Tests for idempotence, exclusions, destinations and context.
- [ ] Meriden: website/app/components/Footer.astro and BaseLayout.astro with local data/component; contextual maps for AI/evidence/document pages; omit private pages. Run validate:repo and website checks.
- [ ] ARDS: common link config/style and idempotent HTML update; specification/governance/developer related links explicitly labelled applied examples. Run repository tests/build.
- [ ] Gate Zero: existing sole active checkout only; read current rules/status; website/gate-zero public allowlist and presentation assets only; public footer and relevant ARDS/authority links. Required website checks plus independent architect review; publish only public site using existing release mechanism.
- [ ] Review all diffs, resolve findings, PR/CI/protected integration, deploy existing destinations and verify actual served pages at desktop/mobile. Record precise limitations if any deployment is blocked.

## Ledger
- Planning: baseline company site cfa1628 includes newly merged Signal buyer-language pages; preserve them.
- Scope: seven sites confirmed; design explicitly approved. Existing earlier orders, paid delivery and DA billing remain outside navigation changes.

- Implementation: four scoped branches/PRs (company #122, Meriden #58, ARDS #11, Gate #132). Gate static 17/17; Gate browser passed; ARDS desktop/mobile 3/3; company helper 3/3.
- Independent reviewer /root/network_review approved with minor issues, no blocking findings. Resolved contextual maritime overmatching, homepage Gate enquiry label and line-ending churn. No new product activation.
- Ruling: the seven approved canonical public destinations are the navigation scope; private Signal application checkout and customer delivery templates remain untouched, as required by the design.
- Validation: all 14 canonical/topic destinations returned HTTP200 with expected final URLs. Meriden local WSL validation encountered existing Windows esbuild dependencies; repository CI runs the required full validation in a clean Linux environment.
