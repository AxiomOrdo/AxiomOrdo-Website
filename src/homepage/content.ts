/**
 * Single source of truth for the AxiomOrdo homepage: copy, destinations,
 * status gates and the one experiment switch. Components hold no URLs or
 * claims of their own, so a gate is opened or closed by editing this file.
 *
 * After any edit, regenerate the static markup:  node scripts/prerender-homepage.mjs
 *
 * "Checked" notes record what was observed on the live sites on
 * 5 December 2026. They are evidence for this draft, not a release approval.
 */

const AO = ""; // Same-origin routes work on preview and production.
const MERIDEN = "https://www.meridencompliance.com";
const GATE_ZERO = "https://gate-zero.tech";

export interface LinkItem {
  label: string;
  href: string;
}

/* ───────────────────────────── First screen ───────────────────────────── */

export const hero = {
  promise: "Audits and document tools that show their working.",
  support:
    "AxiomOrdo audits websites and builds document tools that state what they checked, what they found and where their limits are.",
};

export const signal = {
  name: "Ordo Signal",
  /** Brief wording. The entry price is the 50-page report on /signal#services. */
  offer: { lead: "Website readiness audits", price: "from £297" },
  summary: "See how clearly search engines and AI tools can read your website.",
  /**
   * The label says what happens next. It is not "Buy now": the route is an
   * enquiry, then a fixed quote, then checkout. Change the label only when a
   * direct purchase route has been verified.
   */
  action: { label: "See audit options", href: `${AO}/signal#services` },
  actionNote: "A paid audit. It starts with an enquiry, not a checkout.",
  reportLine: "Each report shows the evidence behind your grade and a prioritised plan of fixes.",
  scoreCaption: "Every site is scored out of 100 across five areas.",
};

/* ───────────────────────────── Tools index ───────────────────────────── */

export type ToolStatus = "open" | "details-only" | "under-repair";

export interface Tool {
  id: "ordo-signal" | "exhibitkit" | "ao-pdf" | "document-assurance";
  name: string;
  status: ToolStatus;
  /** Words shown beside the status mark. */
  statusLabel: string;
  /** The product's job. It is the link label when `href` is set, plain text when not. */
  job: string;
  /** `null` means no destination is offered yet. */
  href: string | null;
  /** True when the destination is not on axiomordo.com. */
  external: boolean;
  note: string;
}

export const toolsIndex = { heading: "Pick a tool by the job it does" };

export const tools: Tool[] = [
  {
    id: "ordo-signal",
    name: "Ordo Signal",
    status: "open",
    statusLabel: "Open",
    job: "Audit how search engines and AI tools read your website",
    href: `${AO}/signal`,
    external: false,
    note: "Paid audits from £297. You enquire first.",
  },
  {
    /*
     * GATE (closed): the builder failed the last live interaction check and the
     * repair has passed only in isolation. Until a fresh hosted test passes,
     * this links the product page and promises nothing about the builder.
     * When it passes: status "open", statusLabel "Open",
     * job "Assemble PDFs into one indexed exhibit packet",
     * href `${MERIDEN}/exhibitkit/builder`, and drop the re-test sentence.
     * Checked: the product page returns 200.
     */
    id: "exhibitkit",
    name: "ExhibitKit",
    status: "details-only",
    statusLabel: "Product page only",
    job: "See how ExhibitKit assembles PDFs into one indexed exhibit packet",
    href: `${MERIDEN}/exhibitkit`,
    external: true,
    note: "Goes to the product page on meridencompliance.com. The builder is being re-tested.",
  },
  {
    /*
     * GATE (passed for this draft): the brief allows this link only after the
     * promised workflow is confirmed. Checked on the hosted pages in headless
     * Chromium 131: Merge (two 1-page PDFs in, a valid 2-page PDF saved) and
     * Split (pages 1-2 saved) both completed, and no request carried a body.
     * Inspect, compare, redact and the other workflows were not exercised, so
     * the label names only merge and split. Re-run before release. If it
     * fails, set href to null and status to "under-repair".
     */
    id: "ao-pdf",
    name: "AO-PDF",
    status: "open",
    statusLabel: "Open",
    job: "Merge and split PDFs in your browser, with no upload",
    href: `${AO}/ao-pdf/`,
    external: false,
    note: "Supported in Chromium browsers such as Chrome and Edge. Safari and Firefox are not yet supported.",
  },
  {
    /*
     * Public Trial restored in PR #117; signed-out Word SAMPLE download verified.
     * Recheck the visitor route before release. This card does not promote Pro.
     */
    id: "document-assurance",
    name: "Document Assurance",
    status: "open",
    statusLabel: "Free trial",
    job: "Build a sample report from your text",
    href: `${AO}/da/`,
    external: false,
    note: "Preview your text and download a watermarked Word sample.",
  },
];

/* ───────────────────────────── Product proof ───────────────────────────── */

export interface RubricArea {
  area: string;
  question: string;
  points: number;
}

/** Areas, questions and points as printed in the report published at /signal/sample-report.html. */
export const rubric: RubricArea[] = [
  {
    area: "Access to your site",
    question: "Can search tools open your pages and find their way around?",
    points: 28,
  },
  {
    area: "Clarity of your content",
    question: "Can a tool pick out a direct answer from your pages?",
    points: 24,
  },
  {
    area: "Business identity",
    question: "Is it clear which business provides the service and who wrote the advice?",
    points: 16,
  },
  {
    area: "Evidence for your claims",
    question: "Do figures, examples and original sources support what you say?",
    points: 20,
  },
  {
    area: "How current your advice is",
    question: "Can a reader tell when you published or last reviewed your guidance?",
    points: 12,
  },
];

export const proof = {
  heading: "What can a Signal Report Give You To Act On?",
  /** From "What the full audit shows" on /signal. */
  lede: "We trace how a search tool reaches your service pages, identifies the people behind the advice and follows the evidence for your claims. The report shows where that trail breaks and which changes are worth making first.",
  rubricHeading: "Every site is scored out of 100",
  rubricColumns: { area: "Area and what it tells you", points: "Points" },
  /** Carried over word for word from the live homepage. */
  ownAudit:
    "Ordo Signal is the audit service behind our own website audit of 5 December 2026: 99 URLs attempted, 91 distinct pages assessed. That baseline predates this redesign.",
  sampleTitle: "Sample report — fictional business",
  sampleBody: "Explore a complete Ordo Signal report for Northstar Compliance, a fictional business. See the checks, supporting evidence and prioritised fixes in the same format used for an audit.",
  sampleNote: "Illustrative sample only. This is not a Meriden Compliance audit or a customer result.",
  exampleReport: {
    label: "Read the labelled sample report",
    href: `${AO}/signal/sample-report.html`,
  },
};

/* ───────────────────────────── Group brands ───────────────────────────── */

export interface GroupBrand {
  id: "meriden" | "gate-zero";
  name: string;
  tag: string;
  summary: string;
  link: LinkItem;
}

export const group = { heading: "Also in the AxiomOrdo group" };

export const groupBrands: GroupBrand[] = [
  {
    /* A group brand with its own website. Not a homepage hero and not a second shop. */
    id: "meriden",
    name: "Meriden Compliance",
    tag: "Own website and shop",
    summary:
      "Editable templates and guidance for ship managers and QHSE teams. Packs, prices and checkout are on Meriden's own site, not here.",
    link: {
      label: "Visit Meriden Compliance for maritime templates and guidance",
      href: `${MERIDEN}/`,
    },
  },
  {
    /* A separate pilot. Not a fourth paid product and not an open checkout. */
    id: "gate-zero",
    name: "Gate Zero",
    tag: "Pilot, by enquiry",
    summary:
      "Checks the documents in a Gateway 2 construction evidence submission against specified controls and criteria. It checks documents only: technical design adequacy remains with your competent professionals, and regulatory decisions remain with the Building Safety Regulator. Pilot enquiries are open; the fully automated customer journey is not yet live, and no rollout date is promised here.",
    link: {
      label: "Read about the Gate Zero construction evidence pilot",
      href: `${GATE_ZERO}/`,
    },
  },
];

/* ─────────────────────────────── Articles ─────────────────────────────── */

export interface Article {
  title: string;
  /** The article's own URL on the site that publishes it. Preserve exactly. */
  href: string;
  owner: string;
  topic: string;
  author?: string;
  published?: { iso: string; display: string };
}

export const articlesSection = {
  heading: "Articles",
  note: "Four articles by Phillip Inzaghi, published on Meriden Compliance, alongside general information from our businesses.",
  all: { label: "Browse all Meriden Compliance insights", href: `${MERIDEN}/insights` },
  /* The AxiomOrdo hub that gathers guides, insights and tools in one place. */
  resources: { label: "Browse AxiomOrdo guides and resources", href: `${AO}/resources` },
};

export const articles: Article[] = [
  {
    /* The page carries no author or date, so none is shown. */
    title: "Is the old five-employee rule still on your fire safety website?",
    href: `${AO}/signal/fire-risk-assessment-five-employee-rule.html`,
    owner: "Ordo Signal",
    topic: "Worked example",
  },
  {
    title: "Your Safety Dashboard Is Green. So Why Do the Same Findings Keep Coming Back?",
    href: `${MERIDEN}/insights/maritime-qhse/why-maritime-safety-findings-keep-coming-back`,
    owner: "Meriden Compliance",
    topic: "Maritime QHSE",
    author: "Phillip Inzaghi",
    published: { iso: "2026-08-28", display: "28 August 2026" },
  },
  {
    title: "Why Work Should Not Start Just Because the Permit Is Approved",
    href: `${MERIDEN}/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved`,
    owner: "Meriden Compliance",
    topic: "Maritime QHSE",
    author: "Phillip Inzaghi",
    published: { iso: "2026-08-06", display: "6 August 2026" },
  },
  {
    title: "False Assurance in Maritime Compliance: When Good Records Hide Poor Control",
    href: `${MERIDEN}/insights/maritime-qhse/false-assurance-maritime-compliance`,
    owner: "Meriden Compliance",
    topic: "Maritime QHSE",
    author: "Phillip Inzaghi",
    published: { iso: "2026-08-04", display: "4 August 2026" },
  },
  {
    title:
      "AI Governance in Maritime: How to Control AI-Supported Work Through Your Safety Management System",
    href: `${MERIDEN}/insights/maritime-ai/why-ai-policies-fail`,
    owner: "Meriden Compliance",
    topic: "Maritime AI",
    author: "Phillip Inzaghi",
    published: { iso: "2026-08-01", display: "1 August 2026" },
  },
];

/* ───────────────────── Company identity (footer only) ───────────────────── */

export const company = {
  name: "AxiomOrdo Ltd",
  descriptor: "Regulatory Intelligence Group",
  registration: "Registered in England and Wales, company number 17179868.",
  registeredOffice: "Registered office: 128 City Road, London, United Kingdom, EC1V 2NX.",
  email: "sales@axiomordo.com",
  copyrightYear: 2026,
  /** Set to the date of the release review. */
  lastReviewed: { iso: "2026-12-05", display: "5 December 2026" },
};

export const veteranOwned = {
  href: "https://www.britishveteranowned.co.uk/directory/axiomordo-ltd",
  image: "/images/british-veteran-owned-white.png",
  label: "British Veteran Owned",
};

export const companyLinks: LinkItem[] = [
  { label: "About AxiomOrdo", href: `${AO}/company/about` },
  { label: "Founder: Phillip Inzaghi", href: `${AO}/authors/phillip-inzaghi` },
  { label: "ARDS Standard", href: "https://ards.axiomordo.com/" },
  { label: "Contact", href: `${AO}/contact` },
  { label: "Resources and guides", href: `${AO}/resources` },
  {
    label: "Companies House record",
    href: "https://find-and-update.company-information.service.gov.uk/company/17179868",
  },
  /* Required in every AxiomOrdo site footer with this exact label and URL. */
  { label: "ICO registration ZC216112", href: `${AO}/legal/ico-registration/` },
  {
    label: "British Veteran Owned listing",
    href: veteranOwned.href,
  },
  { label: "Armed Forces discount", href: `${AO}/armed-forces-discount.html` },
];

export const legalLinks: LinkItem[] = [
  { label: "Privacy", href: `${AO}/legal/privacy` },
  { label: "Terms", href: `${AO}/legal/terms` },
  { label: "Cookies", href: `${AO}/legal/cookies` },
  { label: "Accessibility", href: `${AO}/legal/accessibility` },
];

/* ────────────────────────────── Navigation ────────────────────────────── */

export interface NavItem extends LinkItem {
  /** "not-tiny" hides below 360px; "desktop" shows from 1024px. */
  show: "always" | "not-tiny" | "desktop";
}

/** The Signal action is deliberately absent here so its position can be tested cleanly. */
export const nav: NavItem[] = [
  { label: "Tools", href: "#tools", show: "always" },
  { label: "Group brands", href: "#group", show: "desktop" },
  { label: "Articles", href: "#articles", show: "desktop" },
  { label: "About", href: `${AO}/company/about`, show: "not-tiny" },
  { label: "Contact", href: `${AO}/contact`, show: "always" },
];

/* ────────────────────────────── Experiment ────────────────────────────── */

export const experiment = {
  /**
   * HYPOTHESIS, not a finding: repeating the same Signal action after the
   * report example leads to more qualified enquiries. The control is the
   * first-screen action alone.
   *
   * Nothing here assigns visitors. Random assignment belongs to the existing,
   * permitted analytics tool, and only if eligible traffic supports it. The
   * preview parameter exists so each arm can be reviewed and tested by hand:
   *   /?signal-cta=after-example
   */
  repeatSignalAction: {
    onByDefault: false,
    previewParam: "signal-cta",
    previewValue: "after-example",
  },
};
