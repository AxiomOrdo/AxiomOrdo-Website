// Authored page content for solution routes that previously served generic
// scope text. Both pages state the active offer and route to it; neither
// invents a standalone consulting service.

export const solutionDocuments = {
  "/solutions/audit-assurance": {
    eyebrow: "Solutions",
    title: "Audit and assurance: what we actually deliver",
    description:
      "AxiomOrdo does not offer statutory audit or certification. This page sets out the audit-readiness work delivered through Meriden reviews and Ordo Signal audits.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    modified: "2026-12-10",
    scope: "Audit readiness and evidence review, delivered through current offers",
    actions: [
      ["See the readiness review", "/meriden/psc-readiness"],
      ["Get the free PSC checklist", "/meriden/psc-checklist"],
    ],
    sections: [
      {
        heading: "What this page is, and is not",
        paragraphs: [
          "AxiomOrdo does not offer statutory audit, certification, classification or an audit opinion. It is not an accredited certification body and does not act for a flag administration.",
          "What it does offer is bounded evidence work: finding where a company's records do not support the position it intends to take, and setting out what to fix first. That work is delivered through two current offers, not as a separate consulting practice.",
        ],
        table: {
          caption: "Where the assurance work sits",
          columns: ["Offer", "What it produces", "Route"],
          rows: [
            [
              "Meriden readiness review",
              "A scoped position on agreed evidence, a prioritised gap register, an action plan and a management debrief",
              "[Maritime Compliance & PSC Readiness Review](/meriden/psc-readiness)",
            ],
            [
              "Ordo Signal website audit",
              "Evidence-backed findings about whether search and AI tools can reach and understand a firm's public claims, with a prioritised fix list",
              "[Ordo Signal](/signal)",
            ],
            [
              "Meriden templates and packs",
              "Editable structures for inspection, SMS, training and controlled AI adoption",
              "[Meriden shop](https://www.meridencompliance.com/shop)",
            ],
            [
              "Free PSC self-inspection checklist",
              "A self-directed walk-round across seven inspection areas",
              "[Get the checklist](/meriden/psc-checklist)",
            ],
          ],
        },
      },
      {
        heading: "The problem it addresses",
        paragraphs: [
          "Inspection pressure exposes uncertainty, not only missing paperwork. A vessel can hold procedures, records and closed corrective actions while the shore team still cannot say what would be produced, explained or demonstrated if asked today.",
          "The useful output is a bounded position: what is ready, what needs confirmation and what should be addressed first. A score would hide exactly the uncertainty the review is meant to surface.",
        ],
      },
      {
        heading: "Worked example: a documented control and a working one",
        paragraphs: [
          "A company produces an approved permit, a completed risk assessment and a signed toolbox talk for high-risk work. Every document is correct.",
          "The same company cannot show that the isolation was physically in place when work began. The documents answer whether the work was planned and authorised. They do not answer whether the safeguard was present at the point of work.",
          "The conclusion is not that the paperwork is false. It is that the evidence set is incomplete for the question being asked. The fix is operational evidence at the point of work, which is a different control from the permit itself.",
          "IOGP Report 459-1 describes Start Work Checks as a way for frontline workers to check safeguards at the task location before work starts. See the [original IOGP guidance](https://idms.iogp.org/Documents/1084). This industry guidance helps teams check safeguards at the job site. It does not certify the work or establish on its own that it is safe.",
          "This distinction is set out in [False Assurance in Maritime Compliance](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance) and [Why Work Should Not Start Just Because the Permit Is Approved](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved).",
        ],
      },
      {
        heading: "What we do not do",
        bullets: [
          "We do not issue certificates, audit opinions or statements of compliance.",
          "We do not guarantee that an inspection, audit or certification will pass.",
          "We do not replace the company's own management system, internal audit or flag requirements.",
          "We do not claim a statistically representative sample. A review covers the scope agreed in writing.",
          "We do not sell a compliance score.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "If you need an external position on the evidence you can produce, use the [review enquiry route](/meriden/psc-readiness); scope, fee and timetable are confirmed before work begins. If you want to structure your own preparation first, the [free PSC checklist](/meriden/psc-checklist) is the cheapest place to start.",
        ],
      },
    ],
    related: [
      ["Meriden overview", "/platforms/meriden"],
      ["Management systems", "/meriden/management-systems"],
      ["Evidence provenance", "/solutions/evidence-provenance"],
      ["Methodology", "/company/methodology"],
    ],
  },

  "/solutions/evidence-provenance": {
    eyebrow: "Solutions",
    title: "Evidence provenance: keeping the source trail",
    description:
      "How AxiomOrdo records the source, date, criterion and limit behind a conclusion, with a worked example and the tools used to keep the trail.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Published analysis, Ordo Signal audits, Meriden reviews and AO-PDF manifests",
    actions: [
      ["Read the methodology", "/company/methodology"],
      ["Open the Evidence Manifest tool", "/ao-pdf/tools/evidence-manifest/"],
    ],
    sections: [
      {
        heading: "What provenance means here",
        paragraphs: [
          "Provenance is the record of where a statement came from and how it was used. It answers four questions: what was observed, where, when, and against what criterion.",
          "It is not a citation count. A page can carry ten links and still give a reader no way to check whether any of them supports the wording.",
        ],
      },
      {
        heading: "Why it matters",
        bullets: [
          "A conclusion can be rechecked by somebody else, including after the page has changed.",
          "A reader can see whether a source is binding law, official guidance, a standard or our interpretation.",
          "A disagreement can be resolved by returning to the evidence rather than by trading opinions.",
          "A correction can be made at the right point, instead of rewriting the whole conclusion.",
        ],
      },
      {
        heading: "How we keep the trail",
        table: {
          caption: "What is recorded for each kind of work",
          columns: ["Work", "Source record", "What is retained"],
          rows: [
            [
              "Ordo Signal audit",
              "Final URL, HTTP status, response size and capture time; the observed value for each check",
              "The criterion, the observation, the excerpt and the recoverable points for each finding",
            ],
            [
              "Meriden readiness review",
              "The scope and the evidence supplied by the client",
              "Each gap, its consequence, its owner and the reviewer's bounded conclusion",
            ],
            [
              "Published analysis",
              "The instrument, provision, publisher address and access date",
              "The source type under the authority policy and any limit on the conclusion",
            ],
            [
              "AO-PDF Evidence Manifest",
              "Local SHA-256 records for source files",
              "A machine-readable and readable manifest, generated in the browser without uploading the documents",
            ],
          ],
        },
      },
      {
        heading: "Worked example: a claim with a date problem",
        paragraphs: [
          "A service page says a written fire risk assessment is only required once a business employs five or more people. A reader asks whether that is still current.",
          "The observation is the published wording. The source is the Fire Safety Order for England and Wales, with official Home Office guidance second in the hierarchy. The recording requirement changed on 1 October 2023.",
          "The conclusion is that the five-employee threshold is out of date for premises within the Order. The action is to correct the service page, and to keep a dated article about the old rule only with a visible note and a link to current guidance.",
          "The limit is jurisdictional. The conclusion applies to England and Wales and to premises within the Order's scope, not to every fire-safety regime.",
          "The same chain is published as [a Signal guidance note](/signal/fire-risk-assessment-five-employee-rule.html), so a reader can follow it without relying on this summary.",
        ],
      },
      {
        heading: "What provenance does not prove",
        bullets: [
          "A link shows where a statement came from, not that the source supports it.",
          "A hash shows that bytes are unchanged, not that a document is true or complete.",
          "A dated source shows when it was published, not that it is still current.",
          "A recorded assumption is still an assumption. It is visible so that a reader can challenge it.",
        ],
        note: "Provenance makes a conclusion checkable. It does not make it correct, and we do not present it as if it did.",
      },
      {
        heading: "Asking for the evidence",
        paragraphs: [
          "If you want the source trail behind a published conclusion, ask for it at [sales@axiomordo.com](mailto:sales@axiomordo.com). For a paid Signal report, the observation and criterion are printed against each finding, so the trail is already in the document.",
        ],
      },
    ],
    related: [
      ["Methodology", "/company/methodology"],
      ["Authority and evidence policy", "/company/authority-policy"],
      ["Audit and assurance", "/solutions/audit-assurance"],
      ["AO-PDF tools", "/resources/tools"],
    ],
  },
};
