// Authored page content for the Meriden routes hosted on the AxiomOrdo site.
// Meriden Compliance is an AxiomOrdo Ltd brand. Offers, scope and deliverables
// here mirror the published Meriden pages. No fee, client or outcome is added.

export const meridenDocuments = {
  "/platforms/meriden": {
    eyebrow: "Platforms",
    title: "Meriden Compliance: current offers and scope",
    description:
      "Current Meriden Compliance offers for maritime operators: a free PSC checklist, a scoped readiness review, a founding operator pilot and shop templates.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Meriden Compliance, an AxiomOrdo Ltd brand, for maritime operators",
    actions: [
      ["Enquire about a review", "/meriden/psc-readiness"],
      ["Get the free PSC checklist", "/meriden/psc-checklist"],
    ],
    sections: [
      {
        heading: "What Meriden Compliance is",
        paragraphs: [
          "Meriden Compliance is an AxiomOrdo Ltd brand for maritime operators. It provides practical readiness support: checklists and templates that a vessel or shore team can use directly, a bounded independent review where a company needs an external position, and controlled pilot work on machine-readable regulatory records.",
          "It is not a certification body, a classification society or a flag administration. It does not issue statutory certificates and does not replace a company's safety management system.",
        ],
      },
      {
        heading: "Current offers",
        table: {
          caption: "What is available now",
          columns: ["Offer", "What you receive", "Format", "How to start"],
          rows: [
            [
              "Free PSC Self-Inspection Checklist",
              "Seven inspection areas plus a final ten-point walk-round, with the check and why it matters side by side",
              "Free download after email sign-up",
              "[Get the checklist](/meriden/psc-checklist)",
            ],
            [
              "Maritime Compliance & PSC Readiness Review",
              "A defined scope, prioritised evidence-gap register, practical readiness action plan and management debrief",
              "Paid independent engagement; fee and timetable confirmed in writing after a scope discussion",
              "[See the review scope](/meriden/psc-readiness)",
            ],
            [
              "30-Day Founding Operator Pilot",
              "A structured four-week dry run of the ARDS operator pack, with weekly feedback and a final evaluation. Nine places.",
              "Application; no purchase commitment and no confidential company information required",
              "[Apply for a pilot place](/meriden/ai-readiness-pilot)",
            ],
            [
              "ARDS Maritime Founding Panel",
              "Industry scrutiny of machine-readable regulatory records and the ARDS specification",
              "Panel participation through the ARDS specification site",
              "[Read about the panel](https://ards.axiomordo.com/#maritime-founding-panel)",
            ],
            [
              "Templates and implementation packs",
              "Editable maritime templates, implementation systems and digital working packs for inspection, SMS, training and controlled AI adoption",
              "Paid products in the Meriden shop",
              "[Browse the Meriden shop](https://www.meridencompliance.com/shop)",
            ],
            [
              "Maritime QHSE insights",
              "Dated, attributed analysis on QHSE, audit evidence and AI governance",
              "Free articles",
              "[Read the insights](https://www.meridencompliance.com/insights)",
            ],
          ],
        },
      },
      {
        heading: "What a review produces",
        paragraphs: [
          "The paid review is deliberately bounded. It examines the records and arrangements agreed with the client, then sets out what appears ready, what needs confirmation and what should be addressed first.",
        ],
        bullets: [
          "A scope and evidence record, so the client can see what was and was not reviewed.",
          "A prioritised register of evidence gaps, each with its consequence and an owner.",
          "A practical readiness action plan, ordered by what matters before external scrutiny.",
          "A management debrief that states a bounded position rather than a compliance score.",
        ],
        note: "The review does not produce an audit opinion, a certificate or a promise about an inspection outcome. The exact boundary is confirmed in writing before work starts.",
      },
      {
        heading: "Scope and exclusions",
        table: {
          caption: "Where Meriden work stops",
          columns: ["In scope", "Outside scope"],
          rows: [
            ["Readiness against agreed evidence and the client's own procedures", "Statutory audit, certification or class approval"],
            ["Evidence gaps and the action to close them", "A decision on the outcome of a Port State Control or other inspection"],
            ["Controlled implementation support and templates", "Legal advice or a substitute for the flag administration"],
            ["AI governance guidance inside the management system", "Procuring, deploying or approving an AI tool"],
            ["Pilot evaluation of the ARDS operator pack", "A commitment that ARDS will be adopted as a standard"],
          ],
        },
      },
      {
        heading: "Supporting examples",
        bullets: [
          "[False Assurance in Maritime Compliance](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance) explains why documented controls do not prove that risk is controlled.",
          "[Why Work Should Not Start Just Because the Permit Is Approved](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved) shows the gap between authorisation and a working safeguard.",
          "[30-Day AI Rollout Plan for Maritime Teams](/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/) is a published guide with a four-week sequence and defined outputs.",
        ],
      },
      {
        heading: "Where the offers live",
        paragraphs: [
          "The four articles by Phillip Inzaghi and other general information are listed separately on Meriden Compliance. The Meriden shop, insights and AI readiness pilot are maintained on [www.meridencompliance.com](https://www.meridencompliance.com/). The review, checklist and pilot entry points on this site redirect to their exact Meriden addresses, so there is one maintained copy of each page.",
          "If you need a scope discussion rather than a product, use the review enquiry route. We will confirm what can be reviewed, the fee and the timetable in writing before any work begins.",
        ],
      },
    ],
    related: [
      ["Maritime AI governance", "/meriden/ai-governance"],
      ["Management systems", "/meriden/management-systems"],
      ["Meriden resources", "/meriden/resources"],
      ["Maritime compliance and PSC readiness review", "/meriden/psc-readiness"],
      ["Contact", "/contact"],
    ],
  },

  "/meriden/ai-governance": {
    eyebrow: "Meriden",
    title: "Maritime AI governance: scope and deliverables",
    description:
      "How Meriden helps maritime teams control AI use inside a management system: permitted use, confidentiality, pilot controls, human review and evidence.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "AI governance for maritime operators, inside an existing management system",
    actions: [
      ["Read the 30-day plan", "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/"],
      ["Apply for the pilot", "/meriden/ai-readiness-pilot"],
    ],
    sections: [
      {
        heading: "The problem this addresses",
        paragraphs: [
          "Most maritime AI guidance stops at a policy statement: use AI responsibly, protect confidential information, keep a human in the loop. A policy does not tell a superintendent whether a particular task is permitted, what may be pasted into a tool, who reviews the output, or what record is kept.",
          "The governance question is operational. Which tasks are in scope, on what information, with whose review, and what evidence shows the arrangement is working?",
        ],
      },
      {
        heading: "What the work covers",
        table: {
          caption: "Six areas, and the output each should produce",
          columns: ["Area", "Question it answers", "Output"],
          rows: [
            ["Permitted use", "Which tasks may use an AI tool, and which may not?", "An approved permitted-use list"],
            ["Confidentiality", "What information may never be entered, and what may be entered with care?", "An information-boundary table"],
            ["Pilot controls", "What is being tested, by whom, and what counts as success or failure?", "A pilot record with a go or no-go decision"],
            ["Human review", "Who reviews the output before it is used, and what do they check?", "Named reviewers and an acceptance check"],
            ["Evidence retention", "What record is kept, where, and for how long?", "A controlled register entry"],
            ["Management review", "How does management know whether this is working?", "A dated review input"],
          ],
        },
      },
      {
        heading: "Current offers",
        table: {
          caption: "How to start, and what you receive",
          columns: ["Offer", "What you get", "Commitment"],
          rows: [
            [
              "[30-Day AI Rollout Plan for Maritime Teams](/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/)",
              "A published four-week sequence with a defined output for each week",
              "Free to read",
            ],
            [
              "[30-Day Founding Operator Pilot](/meriden/ai-readiness-pilot)",
              "A structured four-week dry run of the ARDS operator pack, weekly feedback and a final evaluation; nine places",
              "Application; no purchase commitment and no confidential company information required",
            ],
            [
              "[Maritime Compliance & PSC Readiness Review](/meriden/psc-readiness)",
              "A scoped independent review that can include AI governance evidence where it is part of the agreed scope",
              "Paid engagement; fee and timetable confirmed in writing",
            ],
            [
              "[Meriden shop](https://www.meridencompliance.com/shop)",
              "Editable templates, implementation systems and working packs, including controlled AI adoption material",
              "Paid products",
            ],
          ],
        },
      },
      {
        heading: "A worked sequence",
        paragraphs: [
          "A shore team wants to use a language model to summarise draft inspection reports. Week one records that summarising is permitted for internal drafts, but not for reports containing crew medical information. Week two classifies the information types and rules that medical content is never entered.",
          "Week three runs a pilot on five reports: the reviewer is the QHSE manager, the acceptance check is that no factual statement is added or removed, and every correction is recorded. Week four puts the approved use into document control with a review date at the next management review.",
          "The result is a bounded arrangement with an evidence trail, not a policy that nobody can apply.",
        ],
        note: "This sequence is illustrative. The right answer depends on the operator's procedures, the information involved and the provider's terms.",
      },
      {
        heading: "What this does not do",
        bullets: [
          "It does not select, procure, deploy or approve an AI tool.",
          "It does not certify that a use is lawful or compliant.",
          "It does not replace a data protection assessment, a risk assessment or legal advice.",
          "It does not guarantee that a pilot succeeds. A no-go decision is a valid outcome.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "If you need a sequence you can apply this month, read the [30-day plan](/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/). If you want an external position on the evidence you already have, use the [review enquiry route](/meriden/psc-readiness). If you want to test the ARDS operator pack, [apply for a pilot place](/meriden/ai-readiness-pilot).",
        ],
      },
    ],
    related: [
      ["Meriden overview", "/platforms/meriden"],
      ["Management systems", "/meriden/management-systems"],
      ["Trust: AI governance", "/trust/ai-governance"],
      ["30-Day AI Rollout Plan", "/meriden/resources/30-day-ai-rollout-plan-for-maritime-teams/"],
    ],
  },

  "/meriden/management-systems": {
    eyebrow: "Meriden",
    title: "Maritime management systems: implementation evidence",
    description:
      "How Meriden supports ISM and safety management-system implementation: controlled documents, familiarisation, corrective action and inspection-ready evidence.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "ISM and safety management-system implementation support for maritime operators",
    actions: [
      ["Enquire about a review", "/meriden/psc-readiness"],
      ["Get the free PSC checklist", "/meriden/psc-checklist"],
    ],
    sections: [
      {
        heading: "The problem this addresses",
        paragraphs: [
          "A management system can be documented and still not be implemented. Procedures exist, records are completed, audits are closed, and the shore team still cannot say what a vessel would produce if an inspector asked for it today.",
          "Implementation is the evidence that a procedure is used, understood and reviewed. That is a different question from whether the procedure is written.",
        ],
      },
      {
        heading: "What we review or support",
        table: {
          caption: "Management-system areas and the evidence question",
          columns: ["Area", "What we look for"],
          rows: [
            ["Controlled documents", "Whether the selected manuals, plans and procedures are current, available and internally consistent"],
            ["Familiarisation and competence", "Whether the people doing the work can show that they were briefed and can apply the procedure"],
            ["Operational records", "Whether drills, maintenance, life-saving, fire-safety, pollution-prevention and navigation records support the procedure they belong to"],
            ["Corrective action", "Whether a finding has an owner, a correction and evidence that the correction worked"],
            ["Internal audit and review", "Whether the audit and management review produced decisions rather than a closed checklist"],
            ["Vessel and shore alignment", "Whether the onboard and shore positions describe the same reality"],
          ],
        },
      },
      {
        heading: "What you receive",
        bullets: [
          "A defined scope and evidence record, so the boundary of the review is visible.",
          "A prioritised register of gaps, each with its consequence and an owner.",
          "A practical action plan ordered by what matters before external scrutiny.",
          "A management debrief that states a bounded position, not a compliance score.",
        ],
        note: "The review does not issue certificates or audit opinions, and it cannot predict a Port State Control inspection outcome. Exact scope, fee and timetable are confirmed in writing first.",
      },
      {
        heading: "Templates and working packs",
        paragraphs: [
          "Where a team needs a starting structure rather than a review, the [Meriden shop](https://www.meridencompliance.com/shop) provides editable templates, implementation systems and digital working packs. The free [PSC Self-Inspection Checklist](/meriden/psc-checklist) covers seven inspection areas and a ten-point walk-round.",
          "A template is a starting point. It does not evidence that a control is implemented in a particular company, and it does not replace the company's own procedures.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A company can show a completed permit for high-risk work, a signed risk assessment and a toolbox talk. The same company cannot show that the isolation was physically in place when work began.",
          "The documentation is not wrong; it answers a different question. The gap is operational evidence at the point of work. That is the distinction set out in [False Assurance in Maritime Compliance](https://www.meridencompliance.com/insights/maritime-qhse/false-assurance-maritime-compliance) and [Why Work Should Not Start Just Because the Permit Is Approved](https://www.meridencompliance.com/insights/maritime-qhse/why-work-should-not-start-just-because-the-permit-is-approved).",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Use the free checklist to see the shape of the question. Use the [readiness review](/meriden/psc-readiness) when you need an independent, bounded position on the evidence you can actually produce.",
        ],
      },
    ],
    related: [
      ["Meriden overview", "/platforms/meriden"],
      ["Maritime AI governance", "/meriden/ai-governance"],
      ["Maritime compliance and PSC readiness review", "/meriden/psc-readiness"],
      ["Meriden resources", "/meriden/resources"],
    ],
  },
};
