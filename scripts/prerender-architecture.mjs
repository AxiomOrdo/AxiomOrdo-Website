import { breadcrumbMarkup, breadcrumbStyle } from "./breadcrumbs.mjs";
import { documents, navTitles } from "./site-content/index.mjs";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const templatePath = join(root, "public", "architecture-v2", "index.html");
const outputRoot = join(root, "public", "architecture-v2", "routes");
const sitemapRoot = join(root, "public", "sitemaps");
const siteOrigin = "https://www.axiomordo.com";
const corporate = JSON.parse(readFileSync(join(root, "src/lib/corporate-notices.json"), "utf8"));
const corporateByRoute = Object.fromEntries(corporate.notices.map((notice) => [`/legal/${notice.slug}`, notice]));

const groups = {
  platforms: {
    title: "Current AxiomOrdo offers",
    description: "Explore current AxiomOrdo offers: Meriden Compliance products, Ordo Signal website audits and the Gate Zero construction evidence pilot.",
  },
  solutions: {
    title: "Compliance decision support",
    description: "Find AxiomOrdo by the problem you need to solve rather than by product name.",
  },
  industries: {
    title: "Regulatory intelligence by industry",
    description: "AxiomOrdo applies the same authority, provenance and replay principles while respecting domain-specific law, standards and operating reality.",
  },
  resources: {
    title: "Regulatory resources and tools",
    description: "Briefings, tools and technical material are classified by source type, jurisdiction, effective date and last verification.",
  },
  company: {
    title: "About AxiomOrdo",
    description: "AxiomOrdo develops governed systems for authority mapping, evidence provenance, compliance decisions and operational assurance.",
  },
  trust: {
    title: "Trust, security and governance",
    description: "Trust claims are separated into specific, maintainable policies rather than bundled into general assurances.",
  },
  legal: {
    title: "Legal and policy information.",
    description: "Terms and policies governing access to AxiomOrdo websites, products and services.",
  },
};

const details = {
  "/company/about": {
    title: "About AxiomOrdo Ltd",
    description: "Meet AxiomOrdo founder Phillip Inzaghi, verify the company record, explore Meriden Compliance products and Ordo Signal audits, and enquire about the Gate Zero pilot.",
  },
  "/platforms/meriden": {
    title: "Meriden maritime compliance",
    description: "Meriden supports audit readiness, management-system implementation and maritime AI governance with evidence designed for real operations.",
  },
  "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/": {
    title: "30-Day AI rollout plan for maritime teams",
    description: "A phased implementation guide covering permitted use, confidentiality, pilot controls, human review, evidence retention and management review.",
  },
  "/contact": {
    title: "Contact AxiomOrdo",
    description: "Use the relevant route so commercial, technical and partnership enquiries reach the correct workflow.",
  },
};

const legacyRoutes = {
  "/authors/phillip-inzaghi": {
    title: "Phillip Inzaghi author",
    description: "Phillip Inzaghi writes on maritime QHSE, regulatory intelligence, AI governance, evidence provenance and auditability.",
  },
  // Concept products below are not currently offered. Their routes are kept
  // for direct access (see unpromotedRoutes) but carry no sales claim.
  "/verilog": {
    title: "VeriLog",
    description: "VeriLog is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/emissary": {
    title: "Emissary",
    description: "Emissary is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/sentinel": {
    title: "Sentinel",
    description: "Sentinel is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/carbonledger": {
    title: "CarbonLedger",
    description: "CarbonLedger is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/fuelpath": {
    title: "FuelPath",
    description: "FuelPath is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/goldenthread": {
    title: "Golden Thread",
    description: "Golden Thread is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/clearmark": {
    title: "ClearMark",
    description: "ClearMark is not currently offered by AxiomOrdo. See Meriden Compliance products and Ordo Signal audits for current offers.",
  },
  "/meriden-compliance": {
    title: "Meriden Compliance",
    description: "Meriden Compliance provides structured maritime management-system, audit-readiness and operational assurance support.",
  },
  "/meriden-compliance/insights": {
    title: "Meriden Compliance insights",
    description: "Evidence-led maritime compliance insights covering QHSE, AI governance, assurance, investigations and competence.",
  },
  "/meriden-compliance/insights/maritime-ai": {
    title: "Maritime AI governance insights",
    description: "Maritime AI governance analysis for controlled use, verification, competence, document control and accountability.",
  },
  "/meriden-compliance/insights/maritime-ai/why-ai-policies-fail": {
    title: "Why maritime AI policies fail",
    description: "A practical analysis of why an AI policy alone does not control AI-supported work inside a maritime safety system.",
  },
  "/meriden-compliance/insights/risk-safety": {
    title: "Maritime risk and safety insights",
    description: "Practical analysis of risk control, operational safeguards and the difference between documented and working controls.",
  },
  "/meriden-compliance/insights/investigations": {
    title: "Maritime investigations insights",
    description: "Investigation analysis covering evidence, causation, corrective action, confidentiality and defensible reporting.",
  },
  "/meriden-compliance/insights/safety-management-systems": {
    title: "Safety management systems insights",
    description: "ISM and management-system guidance covering procedures, records, implementation, review and audit-ready evidence.",
  },
  "/meriden-compliance/insights/auditing-assurance": {
    title: "Maritime auditing and assurance",
    description: "Audit and assurance analysis focused on evidence trails, controlled implementation, reviewability and corrective action.",
  },
  "/meriden-compliance/insights/human-factors": {
    title: "Maritime human factors insights",
    description: "Analysis of competence, workload, communication, decision pressure and how people interact with formal controls.",
  },
  "/meriden-compliance/insights/leadership-accountability": {
    title: "Maritime leadership and accountability",
    description: "Analysis of ownership, review duties, operational accountability and management decisions in maritime compliance.",
  },
  "/meriden-compliance/insights/training-competence": {
    title: "Maritime training and competence",
    description: "Practical analysis of training quality, competence evidence, familiarisation, supervision and paper compliance limits.",
  },
};

const groupContent = {
  platforms: {
    section: "Available now",
    intro: "Current offers only. Concept products that are not ready to buy are not promoted here; their routes remain available for direct access.",
    cards: [
      ["Meriden Compliance", "Editable maritime templates and guidance, available through the Meriden shop.", "/platforms/meriden"],
      ["Ordo Signal", "Website readiness audits for regulatory, compliance and environmental consultancies.", "/signal"],
      ["Gate Zero", "Construction evidence pilot: organise and review documents for a Gateway 2 submission.", "https://gate-zero.tech/"],
    ],
  },
  solutions: {
    section: "Solution areas",
    intro: "Every solution retains the authority source, interpretation, evidence and decision path.",
    cards: [
      ["Regulatory intelligence", "Convert authoritative sources into current, usable obligations.", "/solutions/regulatory-intelligence"],
      ["Authority mapping", "Link legal and regulatory text to discrete requirement units.", "/solutions/authority-mapping"],
      ["Compliance decision support", "Turn requirements and evidence into bounded operational decisions.", "/solutions/compliance-decision-support"],
      ["Evidence and provenance", "Preserve the source trail behind every conclusion.", "/solutions/evidence-provenance"],
      ["Audit and assurance", "Expose evidence gaps before they become findings.", "/solutions/audit-assurance"],
      ["Management-system implementation", "Move from policy intent to controlled implementation evidence.", "/solutions/management-system-implementation"],
      ["Regulatory data interoperability", "Exchange regulatory records through governed, machine-readable structures.", "/solutions/regulatory-data-interoperability"],
    ],
  },
  industries: {
    section: "Industries",
    intro: "Industry pages connect regulatory problems to platforms, ARDS domain packs and implementation routes.",
    cards: [
      ["Maritime", "ISM, PSC, FuelEU, EU ETS, management systems and operational assurance.", "/industries/maritime"],
      ["Chemicals and manufacturing", "PFAS, supplier evidence and market-access decisions.", "/industries/chemicals-manufacturing"],
      ["Consumer products", "SKU-level evidence, declarations and retailer requests.", "/industries/consumer-products"],
      ["Food and agriculture", "EUDR origin, geolocation and due-diligence evidence.", "/industries/food-agriculture"],
      ["Timber and furniture", "EUDR product-to-plot traceability and DDS preparation.", "/industries/timber-furniture"],
      ["Energy and emissions", "CBAM, ETS and verified emissions evidence.", "/industries/energy-emissions"],
      ["Fire and building safety", "Golden-thread records and controlled safety information.", "/industries/fire-building-safety"],
    ],
  },
  resources: {
    section: "Resource library",
    intro: "Public material clearly separates binding authority from guidance, standards, recommendations and AxiomOrdo interpretation.",
    cards: [
      ["Insights", "Dated, attributed analysis of maritime QHSE, AI governance and website visibility.", "/resources/insights"],
      ["Tools", "Thirteen local PDF workflows, a free website grade and an inspection checklist.", "/resources/tools"],
      ["Guides", "Implementation guidance with scope, audience and review date stated.", "/resources/guides"],
      ["Case studies", "Documented work with its starting position, result and limitations.", "/resources/case-studies"],
    ],
  },
  company: {
    section: "Company and governance",
    intro: "These pages explain who AxiomOrdo is, how its work is controlled and how users can assess trust.",
    cards: [
      ["About AxiomOrdo", "Purpose, operating model and platform portfolio.", "/company/about"],
      ["Methodology", "How sources become requirements, evidence maps and decisions.", "/company/methodology"],
      ["Authority and evidence policy", "Rules for source hierarchy, qualification and interpretation.", "/company/authority-policy"],
      ["Governance", "Change control, review responsibilities and decision ownership.", "/company/governance"],
      ["Partners", "Technology, domain and implementation relationships.", "/company/partners"],
      ["Trust centre", "Security, data handling and responsible disclosure.", "/trust"],
    ],
  },
  trust: {
    section: "Trust documentation",
    intro: "Security and governance material is versioned and updated as capabilities mature.",
    cards: [
      ["Security", "Security controls, scope and reporting channels.", "/trust/security"],
      ["Privacy", "Personal-data handling and user rights.", "/legal/privacy"],
      ["Data handling", "Evidence storage, access, retention and deletion.", "/trust/data-handling"],
      ["AI governance", "Human oversight, bounded use and output limitations.", "/trust/ai-governance"],
      ["Availability", "Service objectives and incident communication.", "/trust/availability"],
      ["Subprocessors", "Third-party services used to deliver the platform.", "/trust/subprocessors"],
      ["Responsible disclosure", "How to report security and evidence-integrity concerns.", "/trust/responsible-disclosure"],
    ],
  },
  legal: {
    section: "Legal documents",
    intro: "Each document states its scope, effective date and applicable entity.",
    cards: [
      ["Privacy policy", "How personal data is handled.", "/legal/privacy"],
      ["Cookie policy", "Cookies and similar technologies used on AxiomOrdo sites.", "/legal/cookies"],
      ["Terms of use", "Terms governing use of the public website.", "/legal/terms"],
      ["Accessibility", "Accessibility position and contact route.", "/legal/accessibility"],
    ],
  },
};

function staticContent(route) {
  const parts = route.split("/").filter(Boolean);
  const group = groupContent[parts[0]];
  if (group && parts.length === 1) return group;
  if (route === "/company/about") {
    return {
      section: "Company, founder and current offers",
      intro: "AxiomOrdo Ltd offers Meriden Compliance products and Ordo Signal website audits. Gate Zero construction evidence checking is available by pilot enquiry. Phillip Inzaghi is its sole founder, director and current core team.",
      cards: [
        ["Phillip Inzaghi", "Verify AxiomOrdo Ltd's founder and director through the public Companies House record.", "https://find-and-update.company-information.service.gov.uk/company/17179868/officers"],
        ["Meriden Compliance", "Editable maritime templates and guidance in the Meriden shop.", "https://www.meridencompliance.com/shop"],
        ["Ordo Signal", "Website readiness audits, starting with a free grade.", "/signal"],
        ["Gate Zero", "Construction evidence pilot for Gateway 2 submissions. Pilot enquiries are open.", "https://gate-zero.tech/"],
        ["Insights", "Published maritime QHSE and AI governance articles by Phillip Inzaghi.", "https://www.meridencompliance.com/insights"],
      ],
    };
  }
  if (route === "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/") {
    return {
      section: "Implementation guide",
      intro: "A phased guide for introducing controlled AI use into maritime teams with explicit permissions, review duties and evidence boundaries.",
      cards: [
        ["Meriden resources", "Return to the wider maritime resource library.", "/meriden/resources"],
        ["AI governance", "Review the related governance route and its stated limits.", "/meriden/ai-governance"],
        ["Contact", "Discuss a controlled implementation requirement with AxiomOrdo.", "/contact"],
      ],
    };
  }
  if (legacyRoutes[route]) {
    return {
      section: "Related routes",
      intro: "Use the related routes below to continue through the AxiomOrdo evidence, platform and governance architecture.",
      cards: [["Platforms", "Explore the platform portfolio and its defined regulatory domains.", "/platforms"], ["Resources", "Read evidence-led material and operational guides.", "/resources"], ["Contact", "Discuss a regulatory, evidence or implementation requirement.", "/contact"]],
    };
  }
  return {
    section: "Route scope",
    intro: "This route is part of a governed information architecture with defined scope, evidence model, limitations and next action.",
    cards: [["Parent route", "Return to the relevant architecture hub.", `/${parts[0]}`], ["Evidence and provenance", "Review how source trails support defensible conclusions.", "/solutions/evidence-provenance"], ["Next action", "Discuss the requirement with AxiomOrdo.", "/contact"]],
  };
}

function staticCardsHtml(cards) {
  return cards.map(([title, description, href]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p><a href="${escapeHtml(href)}">Open route →</a></article>`).join("");
}

const explicitRoutes = [
  ...Object.keys(corporateByRoute),
  "/contact",
  "/company/about",
  "/legal",
  "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/",
  "/platforms/meriden",
  "/meriden/ards-founding-panel",
  "/meriden/resources",
  "/meriden/psc-readiness",
  "/meriden/ai-governance",
  "/meriden/management-systems",
];

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function pretty(value) {
  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

// Authored documents use a deliberately small inline syntax: [label](href).
// Everything is escaped first, and only same-origin, HTTPS and mailto links
// are turned back into anchors.
function inlineMarkup(value) {
  return escapeHtml(String(value)).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) =>
    /^(?:\/|https:\/\/|mailto:)/.test(href) ? `<a href="${href}">${label}</a>` : match,
  );
}

function renderTable(table) {
  const head = table.columns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("");
  const body = table.rows
    .map((row) => `<tr>${row.map((cell, index) => (index === 0 ? `<th scope="row">${inlineMarkup(cell)}</th>` : `<td>${inlineMarkup(cell)}</td>`)).join("")}</tr>`)
    .join("");
  const caption = table.caption ? `<caption>${escapeHtml(table.caption)}</caption>` : "";
  return `<div class="table-wrap"><table>${caption}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderDocument(doc) {
  const meta = [
    doc.owner ? `<span>Owner: ${escapeHtml(doc.owner)}</span>` : "",
    doc.updated ? `<span>Last reviewed: ${escapeHtml(doc.updated)}</span>` : "",
    doc.scope ? `<span>Scope: ${escapeHtml(doc.scope)}</span>` : "",
  ].filter(Boolean).join("");
  const sections = doc.sections.map((section) => {
    const parts = [`<h2>${escapeHtml(section.heading)}</h2>`];
    for (const paragraph of section.paragraphs ?? []) parts.push(`<p>${inlineMarkup(paragraph)}</p>`);
    if (section.bullets?.length) parts.push(`<ul>${section.bullets.map((item) => `<li>${inlineMarkup(item)}</li>`).join("")}</ul>`);
    if (section.steps?.length) parts.push(`<ol>${section.steps.map((item) => `<li>${inlineMarkup(item)}</li>`).join("")}</ol>`);
    if (section.table) parts.push(renderTable(section.table));
    for (const paragraph of section.after ?? []) parts.push(`<p>${inlineMarkup(paragraph)}</p>`);
    if (section.note) parts.push(`<aside class="doc-note">${inlineMarkup(section.note)}</aside>`);
    return `<section class="doc-section">${parts.join("")}</section>`;
  }).join("");
  const related = doc.related?.length
    ? `<nav class="doc-related" aria-label="Related pages"><h2>Related pages</h2><ul>${doc.related
        .map(([label, href]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`)
        .join("")}</ul></nav>`
    : "";
  return `<article class="doc" id="doc"><div class="doc-meta">${meta}</div>${sections}${related}</article>`;
}

function renderActions(actions) {
  return `<div class="actions">${actions
    .map(([label, href], index) => `<a class="button${index ? " alt" : ""}" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`)
    .join("")}</div>`;
}

function routeMetadata(route) {
  if (documents[route]) return documents[route];
  if (corporateByRoute[route]) return corporateByRoute[route];
  if (legacyRoutes[route]) return legacyRoutes[route];
  if (details[route]) return details[route];
  const parts = route.split("/").filter(Boolean);
  const group = groups[parts[0]];
  if (group && parts.length === 1) return group;
  const name = pretty(parts.at(-1) || "AxiomOrdo");
  const sectionName = pretty(parts[0] || "AxiomOrdo");
  const section = sectionName.toLowerCase();
  return {
    title: parts.length > 1 ? `${name} | ${sectionName}` : name,
    description: `${name} is part of AxiomOrdo's ${section} architecture, with defined scope, evidence model, outputs and next action.`,
  };
}

function sitemapRoutes() {
  const routes = [];
  for (const file of readdirSync(sitemapRoot).filter((name) => name.endsWith(".xml")).sort()) {
    const xml = readFileSync(join(sitemapRoot, file), "utf8");
    for (const match of xml.matchAll(/<loc>https?:\/\/[^<]+<\/loc>/g)) {
      routes.push(match[0].replace(/^<loc>https?:\/\/[^/]+/, "").replace(/<\/loc>$/, "") || "/");
    }
  }
  return routes;
}

const navigationNames = new Map(Object.values(groupContent).flatMap(group => group.cards.map(([name, , path]) => [path, name])));
for (const [key, group] of Object.entries(groupContent)) navigationNames.set(`/${key}`, key === "company" ? "Company" : group.section.replace("Platform portfolio", "Platforms").replace("Available now", "Platforms").replace("Solution areas", "Solutions").replace("Resource library", "Resources").replace("Trust documentation", "Trust").replace("Legal documents", "Legal"));
const logicalParents = {
  "/meriden": "/platforms/meriden",
};
function routeTrail(route, knownRoutes) {
  const parts = route.replace(/\/$/, "").split("/").filter(Boolean);
  const ancestors = [];
  if (groupContent.platforms.cards.some(([, , path]) => path === route)) ancestors.push("/platforms");
  for (let i = 1; i < parts.length; i++) {
    const candidate = `/${parts.slice(0, i).join("/")}`;
    const parent = logicalParents[candidate] ?? candidate;
    if (knownRoutes.has(parent)) ancestors.push(parent);
  }
  const name = path => navigationNames.get(path) ?? navTitles[path] ?? routeMetadata(path).title.split(" | ")[0];
  return [{ name: "Home", path: "/" }, ...[...new Set(ancestors)].filter(path => path !== route).map(path => ({ name: name(path), path })), { name: name(route), path: route }];
}

const sourceRoutes = sitemapRoutes();
const routes = [...new Set([...sourceRoutes, ...explicitRoutes, ...Object.keys(legacyRoutes)])]
  .filter((route) => explicitRoutes.includes(route) || legacyRoutes[route] || Object.keys(groups).some((group) => route === `/${group}` || route.startsWith(`/${group}/`)) || route.startsWith("/meriden/"))
  .filter((route) => route !== "/")
  .sort();

// Exact migrated Meriden routes are redirected, not canonical group-site pages.
const migratedMeridenPaths = new Set(["/meriden-compliance", "/meriden/psc-checklist", "/meriden/ai-readiness-pilot", "/meriden-compliance/insights", "/meriden-compliance/insights/maritime-qhse", "/meriden-compliance/insights/maritime-qhse/false-assurance-maritime-compliance", "/meriden-compliance/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved"]);
// Concept routes that are not currently offered: pages are still generated
// so direct links keep working, but they are removed from promotion
// (homepage, navigation, cards and sitemap). This is a de-promotion
// decision by the site owner, recorded here; it is not a deletion and
// the routes are not noindexed.
const unpromotedRoutes = new Set([
  "/verilog",
  "/emissary",
  "/sentinel",
  "/carbonledger",
  "/fuelpath",
  "/goldenthread",
  "/clearmark",
]);
// Documented substantive content dates; do not refresh for builds or metadata-only edits.
const sitemapLastmod = {
  "/": "2026-12-05",
  "/company/about": "2026-12-05",
  "/platforms": "2026-12-05",
  "/signal": "2026-12-06", // Offer and quote wording: a8e846f.
  "/signal/es/": "2026-12-04", // Armed Forces offer: 800cf24.
  "/signal/fire-risk-assessment-five-employee-rule.html": "2026-12-02", // Publication: 4264274.
  // Content completeness programme: authored pages replacing route-scope copy.
  "/company/methodology": "2026-12-08",
  "/company/authority-policy": "2026-12-08",
  "/trust": "2026-12-08",
  "/trust/security": "2026-12-08",
  "/trust/data-handling": "2026-12-08",
  "/trust/availability": "2026-12-08",
  "/trust/subprocessors": "2026-12-08",
  "/trust/ai-governance": "2026-12-08",
  "/trust/responsible-disclosure": "2026-12-08",
  "/resources": "2026-12-08",
  "/resources/insights": "2026-12-08",
  "/resources/guides": "2026-12-08",
  "/resources/tools": "2026-12-08",
  "/resources/case-studies": "2026-12-08",
  "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/": "2026-12-08",
  "/platforms/meriden": "2026-12-08",
  "/meriden/ai-governance": "2026-12-08",
  "/meriden/management-systems": "2026-12-08",
  "/solutions/audit-assurance": "2026-12-08",
  "/solutions/evidence-provenance": "2026-12-08",
};
const sitemapUrls = [
  "/",
  ...new Set([...sourceRoutes, ...explicitRoutes, ...Object.keys(legacyRoutes)].filter((route) => route !== "/")),
].filter(route => !migratedMeridenPaths.has(route.replace(/\/$/, "")))
 .filter(route => !unpromotedRoutes.has(route.replace(/\/$/, "")))
 .sort();
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map((route) => {
    const lastmod = sitemapLastmod[route];
    return lastmod
      ? `  <url><loc>${siteOrigin}${route}</loc><lastmod>${lastmod}</lastmod></url>`
      : `  <url><loc>${siteOrigin}${route}</loc></url>`;
  }),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(root, "public", "sitemap.xml"), sitemapXml);

function linkedNoticeText(value) {
  return escapeHtml(value).replace(/https:\/\/ico\.org\.uk\/make-a-complaint\/|\/(?:da\/(?:privacy|cookies|terms|accessibility)|ao-pdf\/(?:privacy|terms)\/)/g, (href) => `<a href="${href}">${href}</a>`);
}

function corporatePolicyHtml(notice) {
  return `<div style="display:block;max-width:900px"><p>Corporate website · Effective ${escapeHtml(corporate.effectiveDate)}</p>${notice.sections.map((section) => `<section style="margin-top:32px"><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p style="line-height:1.8">${linkedNoticeText(paragraph)}</p>`).join("")}</section>`).join("")}<aside aria-label="Product notices"><h2>Document Assurance trial notices</h2>${["privacy", "cookies", "terms", "accessibility"].map((slug) => `<a style="display:inline-block;margin:8px 20px 8px 0" href="/da/${slug}">Trial ${slug}</a>`).join("")}</aside></div>`;
}

const company = corporate.company;
const companyFooter = `<div class="small" style="max-width:1240px;margin:0 auto;padding:0 24px 32px"><p>${escapeHtml(company.legalName)} · Registered in ${escapeHtml(company.jurisdiction)} · Company number <a href="${escapeHtml(company.companyRegisterUrl)}">${escapeHtml(company.companyNumber)}</a></p>${company.registeredOffice ? `<p>Registered office: ${escapeHtml(company.registeredOffice)}</p>` : ""}<p>Contact: <a href="mailto:${escapeHtml(company.contactEmail)}">${escapeHtml(company.contactEmail)}</a></p>${company.vatNumber ? `<p>VAT number: ${escapeHtml(company.vatNumber)}</p>` : ""}<nav aria-label="Corporate policies">${corporate.notices.map((notice) => `<a style="display:inline-block;margin:8px 20px 8px 0" href="/legal/${notice.slug}">${notice.slug === "terms" ? "Website terms" : pretty(notice.slug)}</a>`).join("")}</nav></div>`;
const template = readFileSync(templatePath, "utf8").replace("</footer>", `${companyFooter}</footer>`);
rmSync(outputRoot, { recursive: true, force: true });

for (const route of routes) {
  const metadata = routeMetadata(route);
  const doc = documents[route];
  const content = doc ? null : staticContent(route);
  const title = `${metadata.title} | AxiomOrdo`;
  const canonical = `${siteOrigin}${route}`;
  const outputRoute = route.replace(/\/$/, "");
  const outputPath = join(outputRoot, `${outputRoute.slice(1)}.html`);
  mkdirSync(join(outputRoot, outputRoute.slice(1, outputRoute.lastIndexOf("/"))), { recursive: true });
  const notice = corporateByRoute[route];
  const trail = routeTrail(route, new Set(routes));
  let page = template
    .replace(/\n  <meta name="description"[^>]*\/>/, `\n  <meta name="description" content="${escapeHtml(metadata.description)}" />\n  <title>${escapeHtml(title)}</title>\n  <link rel="canonical" href="${escapeHtml(canonical)}" />`)
    .replace('<div class="crumbs" id="crumbs"></div>', breadcrumbMarkup(trail))
    .replace("</head>", `${breadcrumbStyle}</head>`)
    .replace('<div class="eyebrow" id="eyebrow"></div>', `<div class="eyebrow" id="eyebrow">${escapeHtml(doc?.eyebrow ?? "")}</div>`)
    .replace('<h1 id="title"></h1>', `<h1 id="title">${escapeHtml(metadata.title)}</h1>`)
    .replace('<p class="lede" id="lede"></p>', `<p class="lede" id="lede">${escapeHtml(metadata.description)}</p>`)
    .replace('<h2 id="section-title"></h2>', doc ? "" : `<h2 id="section-title">${escapeHtml(notice ? "Website policy" : content.section)}</h2>`)
    .replace('<p class="intro" id="section-intro"></p>', doc ? "" : `<p class="intro" id="section-intro">${escapeHtml(notice ? "Read the scoped notice below and use the separate product notices for trial services." : content.intro)}</p>`)
    .replace('<div class="grid" id="grid"></div>', doc
      ? renderDocument(doc)
      : `<div class="${notice ? "policy-content" : "grid"}" id="grid">${notice ? corporatePolicyHtml(notice) : staticCardsHtml(content.cards)}</div>`);
  if (doc?.actions?.length) page = page.replace(/<div class="actions">[\s\S]*?<\/div>/, renderActions(doc.actions));
  const documentedDate = sitemapLastmod[route];
  if (documentedDate) {
    page = page.replace(
      "</head>",
      `<script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebPage", "url": "${canonical}", "dateModified": "${documentedDate}"}</script></head>`,
    );
  }
  writeFileSync(outputPath, page);
}

console.log(`prerender-architecture: generated ${routes.length} deterministic route pages`);

// These deployment destinations use authored static HTML rather than the architecture template.
const staticPages = [
  ["ards-gateway/index.html", "ARDS", []],
  ["legal/ico-registration/index.html", "ICO registration", [["Legal", "/legal"]]],
  ["meriden/resources/index.html", "Resources", [["Meriden", "/platforms/meriden"]]],
  ["meriden/index.html", "Free PSC Self-Inspection Checklist", [["Meriden", "/platforms/meriden"]]],
  ["meriden/ai-readiness-pilot.html", "30-Day Founding Operator Pilot", [["Meriden", "/platforms/meriden"]]],
  ["meriden/psc-readiness-review.html", "Maritime Compliance & PSC Readiness Review", [["Meriden", "/platforms/meriden"]]],
  ["meriden-qhse-hub/index.html", "Maritime QHSE", [["Meriden Compliance", "/meriden-compliance"], ["Insights", "/meriden-compliance/insights"]]],
  ["articles/false-assurance-maritime-compliance.html", "False Assurance in Maritime Compliance: When Good Records Hide Poor Control", [["Meriden Compliance", "/meriden-compliance"], ["Insights", "/meriden-compliance/insights"], ["Maritime QHSE", "/meriden-compliance/insights/maritime-qhse"]]],
  ["articles/why-work-should-not-start-just-because-the-permit-is-approved.html", "Why Work Should Not Start Just Because the Permit Is Approved", [["Meriden Compliance", "/meriden-compliance"], ["Insights", "/meriden-compliance/insights"], ["Maritime QHSE", "/meriden-compliance/insights/maritime-qhse"]]],
];
for (const [filename, name, parents] of staticPages) {
  const target = join(root, "public", filename);
  let html = readFileSync(target, "utf8");
  const canonical = /<link[^>]*rel="canonical"[^>]*href="([^"]+)"/.exec(html)?.[1];
  if (!canonical) throw new Error(`Missing canonical: ${filename}`);
  // Replace only our own generated block, retaining all authored copy and schemas.
  html = html.replace(/<style data-breadcrumbs>[\s\S]*?<\/style>/g, "")
    .replace(/<nav class="site-breadcrumbs"[\s\S]*?<\/nav><script type="application\/ld\+json" data-breadcrumbs>[\s\S]*?<\/script>/g, "");
  const trail = [{ name: "Home", path: "/" }, ...parents.map(([name, path]) => ({ name, path })), { name, path: new URL(canonical).pathname }];
  html = html.replace("</head>", `${breadcrumbStyle}</head>`);
  const markup = breadcrumbMarkup(trail);
  if (/<main\b/.test(html)) html = html.replace(/<main\b[^>]*>/, tag => `${tag}${markup}`);
  else if (html.includes('<header class="hero">')) html = html.replace('<header class="hero">', `${markup}<header class="hero">`);
  else throw new Error(`Missing breadcrumb insertion point: ${filename}`);
  writeFileSync(target, html);
}
