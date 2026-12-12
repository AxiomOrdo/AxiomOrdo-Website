// Authored page content for the resource library.
// Only published material is listed. Items without a verified publication date
// are kept out of the dated tables rather than given an invented one.

export const resourceDocuments = {
  "/resources": {
    eyebrow: "Resources",
    title: "Published guides, insights and tools",
    description:
      "A curated index of AxiomOrdo's published articles, guides, checklists and browser tools, with dates, authors and what each item covers.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Material published by AxiomOrdo and Meriden Compliance",
    actions: [
      ["Read the methodology", "/company/methodology"],
      ["See an example report", "/signal/sample-report.html"],
    ],
    sections: [
      {
        heading: "Start here",
        paragraphs: [
          "If you are checking whether our work is worth paying for, these three items answer most of the first questions.",
        ],
        table: {
          caption: "Three pages to read first",
          columns: ["Item", "What it shows", "Date"],
          rows: [
            [
              "[Methodology](/company/methodology)",
              "How evidence is collected, how pages are selected, how findings are scored and where judgement enters",
              "8 December 2026",
            ],
            [
              "[Case studies](/resources/case-studies)",
              "A documented piece of work with its starting position, result and limitations",
              "8 December 2026",
            ],
            [
              "[Example website audit](/signal/sample-report.html)",
              "A complete report on a fictional business, including findings, evidence and scoring rules",
              "30 November 2026",
            ],
          ],
        },
      },
      {
        heading: "Articles by Phillip Inzaghi",
        paragraphs: [
          "Four articles by Phillip Inzaghi are maintained on Meriden Compliance. General information, including the Ordo Signal fire-risk guide, is separate.",
        ],
        table: {
          caption: "Articles by Phillip Inzaghi",
          columns: ["Title", "Author", "Published", "What it covers"],
          rows: [
            [
              "[Why maritime AI policies fail](https://www.meridencompliance.com/insights/maritime-ai/why-ai-policies-fail)",
              "Phillip Inzaghi",
              "1 August 2026",
              "Why an AI policy alone does not control AI-supported work inside a maritime safety system",
            ],
            [
              "[False Assurance in Maritime Compliance](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance)",
              "Phillip Inzaghi",
              "4 August 2026 (updated 12 December 2026)",
              "Why documented controls, certificates and green dashboards do not by themselves prove that risk is controlled",
            ],
            [
              "[Why Work Should Not Start Just Because the Permit Is Approved](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved)",
              "Phillip Inzaghi",
              "6 August 2026",
              "The difference between an authorised permit and the safeguards being physically present at the worksite",
            ],
            [
              "[Your Safety Dashboard Is Green. So Why Do the Same Findings Keep Coming Back?](https://www.meridencompliance.com/insights/maritime-qhse/why-maritime-safety-findings-keep-coming-back)",
              "Phillip Inzaghi",
              "28 August 2026 (updated 12 December 2026)",
              "Why recurring findings should prompt an assessment of organisational learning",
            ],
          ],
        },
      },
      {
        heading: "General Information",
        paragraphs: ["[Browse Meriden Compliance general information](https://www.meridencompliance.com/insights)."],
        table: {
          caption: "Other published information",
          columns: ["Title", "Publisher", "Published", "What it covers"],
          rows: [
            [
              "[Fire risk assessments: the five-employee rule](/signal/fire-risk-assessment-five-employee-rule.html)",
              "Ordo Signal",
              "2 December 2026",
              "How an out-of-date threshold survives on a service site, and what to check and replace",
            ],
          ],
        },
      },
      {
        heading: "Guides and tools",
        table: {
          caption: "Implementation material and working tools",
          columns: ["Item", "Type", "What it gives you"],
          rows: [
            [
              "[30-Day AI Rollout Plan for Maritime Teams](/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/)",
              "Guide",
              "A four-week sequence covering permitted use, confidentiality, pilot controls, human review, evidence retention and management review",
            ],
            [
              "[Free PSC Self-Inspection Checklist](https://www.meridencompliance.com/resources/psc-self-inspection-checklist)",
              "Checklist",
              "Seven inspection areas plus a ten-point walk-round, for vessel and shore teams preparing for Port State Control",
            ],
            [
              "[AO-PDF tools](/ao-pdf/tools/)",
              "Browser tool",
              "Thirteen PDF workflows that process documents in your browser, including inspection, comparison, evidence manifest and permanent redaction",
            ],
            [
              "[Ordo Signal free check](https://signal-live-web-36268973764.europe-west2.run.app/?lang=en)",
              "Browser tool",
              "A starting grade for up to 50 distinct public pages, with the coverage stated",
            ],
          ],
        },
      },
      {
        heading: "Company and trust documents",
        table: {
          caption: "How the work is governed",
          columns: ["Document", "What it covers"],
          rows: [
            ["[Authority and evidence policy](/company/authority-policy)", "Source hierarchy, verification, conflicting sources, review and corrections"],
            ["[Security](/trust/security)", "Controls by product, and the certifications we do not hold"],
            ["[Data handling](/trust/data-handling)", "What each service processes, where and for how long"],
            ["[Availability](/trust/availability)", "Delivery targets, support routes and what is not promised"],
            ["[Privacy notice](/legal/privacy)", "Personal data on the corporate website"],
            ["[ICO registration](/legal/ico-registration/)", "AxiomOrdo Ltd's registration, reference ZC216112"],
          ],
        },
      },
      {
        heading: "What is not published",
        paragraphs: [
          "We retired the placeholder sections for regulatory briefings, research, technical documentation and a glossary. There was no published material behind them, and a library of empty headings is worse than a shorter library.",
          "Those sections will return when there is a dated, attributed item to put in them. We do not list a resource to fill a page.",
        ],
      },
    ],
    related: [
      ["Insights", "/resources/insights"],
      ["Guides", "/resources/guides"],
      ["Tools", "/resources/tools"],
      ["Case studies", "/resources/case-studies"],
      ["Methodology", "/company/methodology"],
    ],
  },

  "/resources/insights": {
    eyebrow: "Resources",
    title: "Insights",
    description:
      "Published AxiomOrdo analysis on maritime QHSE, regulatory evidence and website visibility, with dates, authors and what each article covers.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Articles published by AxiomOrdo and Meriden Compliance",
    actions: [
      ["Read the authority policy", "/company/authority-policy"],
      ["Browse guides and tools", "/resources/guides"],
    ],
    sections: [
      {
        heading: "Articles by Phillip Inzaghi",
        paragraphs: [
          "These four articles by Phillip Inzaghi are maintained on Meriden Compliance.",
        ],
        table: {
          caption: "Articles by Phillip Inzaghi, in publication order",
          columns: ["Article", "Published", "Author", "Summary"],
          rows: [
            [
              "[Why maritime AI policies fail](https://www.meridencompliance.com/insights/maritime-ai/why-ai-policies-fail)",
              "1 August 2026",
              "Phillip Inzaghi, founder, AxiomOrdo",
              "A policy statement does not tell a team which AI uses are permitted, on what information, with whose review. The article sets out why controlled use has to be operational.",
            ],
            [
              "[False Assurance in Maritime Compliance: When Good Records Hide Poor Control](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance)",
              "4 August 2026, updated 12 December 2026",
              "Phillip Inzaghi, founder, AxiomOrdo",
              "A procedure, permit or certificate shows that a control is documented. It does not show that the control works. The article sets out what operational evidence adds.",
            ],
            [
              "[Why Work Should Not Start Just Because the Permit Is Approved](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved)",
              "6 August 2026",
              "Phillip Inzaghi, founder, AxiomOrdo",
              "A permit records that work was planned and authorised. A start-work check asks whether the safeguards are present, working and understood at the point of work.",
            ],
            [
              "[Your Safety Dashboard Is Green. So Why Do the Same Findings Keep Coming Back?](https://www.meridencompliance.com/insights/maritime-qhse/why-maritime-safety-findings-keep-coming-back)",
              "28 August 2026, updated 12 December 2026",
              "Phillip Inzaghi, founder, AxiomOrdo",
              "Why recurring findings should prompt an assessment of organisational learning.",
            ],
          ],
        },
      },
      {
        heading: "General Information",
        paragraphs: ["[Browse Meriden Compliance general information](https://www.meridencompliance.com/insights)."],
        table: {
          caption: "Other published information",
          columns: ["Article", "Published", "Publisher", "Summary"],
          rows: [
            [
              "[Fire risk assessments: the five-employee rule](/signal/fire-risk-assessment-five-employee-rule.html)",
              "2 December 2026",
              "Ordo Signal",
              "Why the old five-employee threshold can remain on a service website after the recording requirement changed, and how to find and replace it.",
            ],
          ],
        },
      },
      {
        heading: "Editorial standard",
        bullets: [
          "Every article is dated and attributed. We do not publish anonymous analysis.",
          "Sources are ranked under the [authority and evidence policy](/company/authority-policy); binding law is not presented as equivalent to guidance or opinion.",
          "Where an article explains a rule that has changed, it says so and links to the current guidance.",
          "Corrections are made on the page and the date is updated. We do not silently rewrite published analysis.",
        ],
      },
      {
        heading: "Where the articles live",
        paragraphs: [
          "Maritime QHSE and AI governance analysis is maintained on [Meriden Compliance](https://www.meridencompliance.com/insights). Website visibility and search-readiness material is published under [Ordo Signal](/signal). Keeping each article on one site avoids the duplicate, stale copies that used to exist across both.",
        ],
      },
    ],
    related: [
      ["Guides", "/resources/guides"],
      ["Case studies", "/resources/case-studies"],
      ["Methodology", "/company/methodology"],
    ],
  },

  "/resources/guides": {
    eyebrow: "Resources",
    title: "Guides",
    description:
      "Implementation guides published by AxiomOrdo and Meriden Compliance, with the scope, audience and review date stated for each.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Implementation guidance and checklists",
    actions: [
      ["Read the 30-day plan", "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/"],
      ["Ask about a review", "/contact"],
    ],
    sections: [
      {
        heading: "Published guides",
        table: {
          caption: "Guides and checklists currently published",
          columns: ["Guide", "Audience", "Reviewed", "What it does"],
          rows: [
            [
              "[30-Day AI Rollout Plan for Maritime Teams](/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/)",
              "DPAs, QHSE managers and shore teams introducing controlled AI use",
              "8 December 2026",
              "A four-week sequence with defined outputs: permitted use, confidentiality, pilot controls, human review, evidence retention and management review",
            ],
            [
              "[Free PSC Self-Inspection Checklist](https://www.meridencompliance.com/resources/psc-self-inspection-checklist)",
              "Masters, officers, DPAs, QHSE managers and superintendents",
              "No review date stated on the checklist",
              "A walk-round organised by inspection area, with the check and why it matters side by side",
            ],
          ],
        },
      },
      {
        heading: "What a guide is, and is not",
        bullets: [
          "A guide describes a sequence of work and the evidence it should produce.",
          "It is general guidance, not advice on a particular vessel, organisation or jurisdiction.",
          "It does not replace company procedures, flag requirements or a management system.",
          "It does not certify that the work has been done. A review is a separate, scoped engagement.",
        ],
      },
      {
        heading: "Why the list is short",
        paragraphs: [
          "We publish a guide when we can state its scope, audience, review date and limit. We do not publish a guide to fill a section. If you need guidance on a subject that is not listed, ask whether it exists rather than assuming the library is complete.",
        ],
        note: "The placeholder sections for regulatory briefings, research, technical documentation and a glossary were retired. They will return when there is published material behind them.",
      },
    ],
    related: [
      ["Tools", "/resources/tools"],
      ["Insights", "/resources/insights"],
      ["Case studies", "/resources/case-studies"],
    ],
  },

  "/resources/tools": {
    eyebrow: "Resources",
    title: "Tools",
    description:
      "The browser tools AxiomOrdo publishes: thirteen local PDF workflows, a free website grade and a free maritime inspection checklist.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "AO-PDF, Ordo Signal and Meriden Compliance tools",
    actions: [
      ["Open AO-PDF tools", "/ao-pdf/tools/"],
      ["Check a website for free", "https://signal-live-web-36268973764.europe-west2.run.app/?lang=en"],
    ],
    sections: [
      {
        heading: "AO-PDF: thirteen local PDF workflows",
        paragraphs: [
          "AO-PDF processes document bytes in your browser. It does not upload document contents to an AxiomOrdo server and does not retain generated files. The common boundary is 100 MiB per file, 250 MiB aggregate, 500 pages, a 120-second timeout and an estimated working-memory limit of 1,024 MiB. Encrypted PDFs are unsupported.",
        ],
        table: {
          caption: "Admitted AO-PDF workflows and their stated limits",
          columns: ["Tool", "What it does", "Limit or status"],
          rows: [
            ["[Merge PDFs](/ao-pdf/tools/merge/)", "Combine PDF files into one new document", "2–20 files"],
            ["[Split PDF](/ao-pdf/tools/split/)", "Extract selected pages or split a document into separate files", "Up to 200 output pages, 201 rejected"],
            ["[Optimize PDF](/ao-pdf/tools/compress/)", "Rebuild object streams without recompressing embedded images", "Beta: size may not fall"],
            ["[Rotate Pages](/ao-pdf/tools/rotate/)", "Rotate every page by 90°, 180° or 270°", "Page geometry outside 3–14,400 points rejected"],
            ["[Delete Pages](/ao-pdf/tools/delete-pages/)", "Remove selected pages", "At least one page must remain"],
            ["[Add Watermark](/ao-pdf/tools/watermark/)", "Apply printable Latin text to every page", "Up to 120 characters"],
            ["[Add Page Numbers](/ao-pdf/tools/page-numbers/)", "Insert page numbers at one supported position", "Up to 500 pages"],
            ["[Flatten Form Fields](/ao-pdf/tools/flatten/)", "Flatten supported AcroForm field types", "XFA and signature fields rejected"],
            ["[Images to PDF](/ao-pdf/tools/images-to-pdf/)", "Create one PDF from JPG or PNG images", "Up to 20 images, 40 MP each, no OCR"],
            ["[Inspect PDF](/ao-pdf/tools/inspect/)", "Report detected structure, content classes and inspection limits", "Local parse"],
            ["[Compare Documents](/ao-pdf/tools/compare/)", "Compare text, geometry, annotations and rendered pages", "Beta: fixed 96 DPI, not an equivalence finding"],
            ["[Evidence Manifest](/ao-pdf/tools/evidence-manifest/)", "Create local SHA-256 source records and readable manifests", "Local hashing"],
            ["[Permanent Redaction](/ao-pdf/tools/redact/)", "Remove selected visible regions by rebuilding pages as image-only output", "Beta: 50-page cap, complex structures rejected"],
          ],
        },
        after: [
          "The [operating limits](/ao-pdf/limits/) state the tool-specific boundaries and explain why the memory estimate is not a guarantee that an operation will complete.",
        ],
      },
      {
        heading: "Ordo Signal: free website grade",
        paragraphs: [
          "The free check assesses up to 50 distinct public pages and reports the coverage it achieved. It is a starting grade, not the full report: the paid report adds the evidence behind each finding and a prioritised plan.",
        ],
      },
      {
        heading: "Meriden: free PSC self-inspection checklist",
        paragraphs: [
          "The checklist covers certificates and documentation, life-saving appliances, fire safety, pollution prevention, MLC and the human element, navigation and ISM, plus a final ten-point walk-round. It is a readiness aid, not a compliance determination.",
        ],
      },
    ],
    related: [
      ["Guides", "/resources/guides"],
      ["AO-PDF operating limits", "/ao-pdf/limits/"],
      ["Ordo Signal", "/signal"],
      ["Data handling", "/trust/data-handling"],
    ],
  },

  "/resources/case-studies": {
    eyebrow: "Resources",
    title: "Case studies",
    description:
      "A documented AxiomOrdo project with its problem, starting position, work performed, observed result and limitations, plus our case-study evidence standard.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    modified: "2026-12-10",
    scope: "Documented work, not client testimonials",
    actions: [
      ["See the example report", "/signal/sample-report.html"],
      ["Read the methodology", "/company/methodology"],
    ],
    sections: [
      {
        heading: "What counts as a case study here",
        paragraphs: [
          "A case study is published only when we can show five things: a defined problem, the starting position with evidence, the work performed, an observed result that somebody else can re-check, and the limitations of that result.",
          "We do not publish client names, documents or outcomes without written consent. Where consent is not given, we describe the method and the type of work, not the client.",
        ],
      },
      {
        heading: "AO-CS-001: consolidating six duplicated Meriden routes",
        paragraphs: [
          "Type: internal consolidation project, not a client engagement. Status: complete. Original review: 8 December 2026. The route record below was added on 10 December 2026.",
        ],
      },
      {
        heading: "Problem",
        paragraphs: [
          "Six Meriden pages on www.axiomordo.com covered the same subjects as pages maintained on www.meridencompliance.com: the PSC checklist, the founding operator pilot, the insights index, the maritime QHSE hub and two articles.",
          "Two live copies of the same guidance create a maintenance problem before they create a search problem. The older copy keeps being found, is not updated when the new one changes, and gives a reader no reliable way to tell which version is current.",
        ],
      },
      {
        heading: "Starting position",
        bullets: [
          "All six legacy addresses were live and returning content.",
          "They were listed in the generated group sitemap.",
          "No redirects existed, so both copies competed for the same query and the same reader.",
          "The destination pages already existed at exact, verified addresses on the Meriden site.",
        ],
      },
      {
        heading: "Work performed",
        bullets: [
          "Mapped each legacy address to its exact current counterpart. No wildcard or guessed mapping was used.",
          "Added a permanent redirect for each pair, plus its trailing-slash alias, so both forms resolve.",
          "Excluded the redirected addresses from the generated group sitemap.",
          "Kept the legacy source pages rather than deleting them, so the record of what was published is preserved.",
          "Added migration and canonical-host tests to the site's build checks.",
          "Checked the live non-www host and confirmed it canonicalises and returns a normal response.",
          "Left store checkout routes and unrelated product routing untouched.",
        ],
      },
      {
        heading: "Observed result",
        bullets: [
          "Six exact pairs now redirect permanently to the Meriden address that replaced them.",
          "The redirected addresses no longer appear in the generated sitemap.",
          "The migration and canonical-host checks pass in the repository's test suite.",
          "The canonical-host redirects remain ahead of the migration rules in the deployed configuration.",
          "A visitor following an old link reaches the maintained page instead of a stale copy.",
        ],
      },
      {
        heading: "The six destination mappings",
        paragraphs: [
          "Each mapping covers the address shown and its trailing-slash form. The twelve redirect rules can be inspected in the [migration change record](https://github.com/AxiomOrdo/AxiomOrdo-Website/commit/6e278177e671b5bb4e458c10a32f0767a62a8ad2). These records document routing and sitemap changes; they do not measure search performance.",
        ],
        table: {
          columns: ["Legacy AxiomOrdo route", "Maintained Meriden page"],
          rows: [
            ["/meriden/psc-checklist", "[PSC checklist](https://www.meridencompliance.com/resources/psc-self-inspection-checklist)"],
            ["/meriden/ai-readiness-pilot", "[AI readiness pilot](https://www.meridencompliance.com/ai-readiness-pilot)"],
            ["/meriden-compliance/insights", "[Insights](https://www.meridencompliance.com/insights)"],
            ["/meriden-compliance/insights/maritime-qhse", "[Maritime QHSE](https://www.meridencompliance.com/insights/maritime-qhse)"],
            ["/meriden-compliance/insights/maritime-qhse/false-assurance-maritime-compliance", "[False Assurance](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance)"],
            ["/meriden-compliance/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved", "[Start Work Checks](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved)"],
          ],
        },
      },
      {
        heading: "Limitations",
        bullets: [
          "This is an internal consolidation, not a client outcome. It shows how the work is done, not a commercial result.",
          "We did not measure rankings, traffic, conversions or revenue before and after, and we make no claim about them.",
          "The redirects cover the six exact addresses. Other unrelated 404s on the Meriden store, including locale and product addresses, were outside scope and need separate evidence.",
          "The tests are repository and configuration checks. They are not a Search Console validation or a search-engine confirmation.",
          "The consolidation reduces duplication on these two sites. It does not resolve duplicated content published elsewhere.",
        ],
      },
      {
        heading: "Worked example, not a case study",
        paragraphs: [
          "The [example website audit](/signal/sample-report.html) shows a complete report on a fictional compliance business. It is a demonstration of the method: findings, the evidence behind each one, recoverable points and an implementation plan.",
          "It is not a client case study, and the business in it does not exist. We keep it because a buyer can read the whole output before paying, which a summary of a client project could not provide.",
        ],
      },
      {
        heading: "What we will not publish",
        bullets: [
          "A result we cannot point to evidence for.",
          "A client name or document without written consent.",
          "A testimonial presented as a verified outcome.",
          "A percentage improvement without the measurement method, period and baseline.",
        ],
      },
    ],
    related: [
      ["Methodology", "/company/methodology"],
      ["Example website audit", "/signal/sample-report.html"],
      ["Insights", "/resources/insights"],
      ["Authority and evidence policy", "/company/authority-policy"],
    ],
  },

  "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/": {
    eyebrow: "Meriden resources",
    title: "30-day AI rollout plan for maritime teams",
    description:
      "A four-week implementation guide for controlled AI use in maritime teams, covering permitted use, confidentiality, pilot controls, human review and evidence.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Maritime operators introducing AI into existing management-system work",
    actions: [
      ["Ask about the pilot", "/meriden/ai-readiness-pilot"],
      ["Read AI governance", "/meriden/ai-governance"],
    ],
    sections: [
      {
        heading: "What this plan is for",
        paragraphs: [
          "This guide sequences the first month of controlled AI use in a maritime team. It assumes an existing safety management system, defined document control and people who are already accountable for the work.",
          "The plan does not introduce an AI system. It defines what people may use, on what information, with whose review, and what record is kept. A tool can be added later without changing those decisions.",
        ],
        note: "It is general guidance, not legal advice, and it does not replace company procedures, flag requirements or a management system.",
      },
      {
        heading: "Week 1: permitted use and scope",
        paragraphs: [
          "Start with the work, not the tool. List the tasks where a language model might be used: drafting a circular, summarising an inspection report, preparing a toolbox talk, translating a procedure, reviewing a risk assessment.",
          "For each task, decide whether it is permitted, permitted with conditions, or not permitted. Record the decision where the team will find it.",
        ],
        bullets: [
          "Name the tasks that are in scope, and the ones that are explicitly out.",
          "State the approval route for a new use.",
          "State who may use the tool and on which devices or accounts.",
          "Record the reason for each exclusion, so it is not reopened by assumption.",
        ],
        note: "Output to deliver: a one-page permitted-use list, approved by the person accountable for the management system.",
      },
      {
        heading: "Week 2: confidentiality and information boundaries",
        paragraphs: [
          "Decide what may never be entered into a third-party tool: crew personal data, medical information, investigation statements, commercially sensitive charter terms, security arrangements, or anything the company would not send to an external supplier without a contract.",
          "Then decide what may be entered with care, and what may be entered freely because it is already public.",
        ],
        bullets: [
          "Classify the information types the team actually handles.",
          "Match each class to a rule: never, only in an approved tool, or unrestricted.",
          "Check the provider's terms for retention, training use and location before any restricted class is allowed.",
          "Write the rule into the same page as the permitted-use list.",
        ],
        note: "Output to deliver: an information-boundary table that a team member can apply without asking.",
      },
      {
        heading: "Week 3: pilot controls and human review",
        paragraphs: [
          "Run a bounded pilot on one or two tasks. The question is not whether the tool is impressive; it is whether the work is better, the same, or quietly worse once a person has to check it.",
        ],
        bullets: [
          "Define the task, the input, the expected output and the acceptance check before the pilot starts.",
          "Name the reviewer for every output that will be used.",
          "Record what the reviewer changed and why. Repeated corrections are the finding.",
          "Stop the pilot if the review burden is higher than doing the work directly.",
          "Keep a small control sample done without the tool, for comparison.",
        ],
        note: "Output to deliver: a pilot record with the task, reviewer, changes made and a go or no-go decision.",
      },
      {
        heading: "Week 4: evidence, retention and management review",
        paragraphs: [
          "A controlled use needs a record. Decide what is kept: the approved prompt or template, the output that was used, the reviewer, and the date. Decide what is not kept, and do not keep tool outputs that contain restricted information.",
        ],
        bullets: [
          "Add the approved uses to document control, with an owner and a review date.",
          "Record the review evidence in the same place as the work it supports.",
          "Set a review point at the next management review: what was used, what went wrong, what changed.",
          "Give the team a route to report a problem without being blamed for trying the approved process.",
        ],
        note: "Output to deliver: a controlled register entry, a review date and a short management review input.",
      },
      {
        heading: "What good looks like after 30 days",
        bullets: [
          "A team member can say what is permitted without asking.",
          "No restricted information is being pasted into an unapproved tool.",
          "Every used output has a named reviewer.",
          "The evidence sits with the work, not in a separate folder nobody opens.",
          "Management has a dated record of what was tried and what changed.",
        ],
      },
      {
        heading: "What this plan does not do",
        bullets: [
          "It does not select or procure an AI tool.",
          "It does not certify that a use is lawful or compliant.",
          "It does not replace a risk assessment, a data protection assessment or legal advice.",
          "It does not guarantee that a pilot succeeds. A no-go decision is a valid result.",
        ],
      },
    ],
    related: [
      ["Maritime AI governance", "/meriden/ai-governance"],
      ["30-Day Founding Operator Pilot", "/meriden/ai-readiness-pilot"],
      ["Guides", "/resources/guides"],
      ["Authority and evidence policy", "/company/authority-policy"],
    ],
  },
};
