import { companyDocuments } from "./company.mjs";
import { trustDocuments } from "./trust.mjs";
import { resourceDocuments } from "./resources.mjs";
import { meridenDocuments } from "./meriden.mjs";
import { solutionDocuments } from "./solutions.mjs";

// Route -> authored document. The prerenderer renders these instead of the
// generic card grid, so a route in this map must never fall back to
// "Route scope" placeholder copy.
export const documents = {
  ...companyDocuments,
  ...trustDocuments,
  ...resourceDocuments,
  ...meridenDocuments,
  ...solutionDocuments,
};

// Short labels for breadcrumbs and navigation. The document title is written
// for the page heading and the search result, not for a breadcrumb.
export const navTitles = {
  "/company/methodology": "Methodology",
  "/company/authority-policy": "Authority and evidence policy",
  "/trust": "Trust centre",
  "/trust/security": "Security",
  "/trust/data-handling": "Data handling",
  "/trust/availability": "Availability",
  "/trust/subprocessors": "Subprocessors",
  "/trust/ai-governance": "AI governance",
  "/trust/responsible-disclosure": "Responsible disclosure",
  "/resources": "Resources",
  "/resources/insights": "Insights",
  "/resources/guides": "Guides",
  "/resources/guides/eu-ets-maritime": "Maritime EU ETS",
  "/resources/guides/eu-ets-maritime/voyage-example": "Voyage example",
  "/resources/guides/eu-ets-maritime/reporting-checklist": "Fuel records checklist",
  "/resources/tools": "Tools",
  "/resources/case-studies": "Case studies",
  "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/": "30-day AI rollout plan",
  "/platforms/meriden": "Meriden Compliance",
  "/meriden/ai-governance": "Maritime AI governance",
  "/meriden/management-systems": "Management systems",
  "/solutions/audit-assurance": "Audit and assurance",
  "/solutions/evidence-provenance": "Evidence provenance",
};

const duplicates = [companyDocuments, trustDocuments, resourceDocuments, meridenDocuments, solutionDocuments]
  .flatMap((group) => Object.keys(group))
  .filter((route, index, routes) => routes.indexOf(route) !== index);
if (duplicates.length) throw new Error(`Duplicate document routes: ${duplicates.join(", ")}`);
