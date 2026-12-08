// Authored page content for company policy routes.
// Every statement here is scoped to what the repository, the published example
// report and the live service terms support. Do not add client outcomes,
// certifications or measured results that cannot be evidenced.

export const companyDocuments = {
  "/company/methodology": {
    eyebrow: "Company",
    title: "Methodology: evidence, scoring and review",
    description:
      "How AxiomOrdo collects evidence, selects pages, scores findings, performs manual review and handles uncertainty, with a worked example from a published report.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Ordo Signal website audits, and the evidence discipline used in Meriden reviews",
    actions: [
      ["See a report with its evidence", "/signal/sample-report.html"],
      ["Ask about a review", "/contact"],
    ],
    sections: [
      {
        heading: "What this page covers",
        paragraphs: [
          "This page explains how AxiomOrdo collects evidence and reaches a conclusion. It covers Ordo Signal website audits in detail, because those reports are produced repeatedly and can be checked line by line. The same discipline applies to the evidence work behind a Meriden readiness review.",
          "It is written for two readers: a buyer deciding whether a report is worth paying for, and a reviewer testing whether a finding is supported. Where judgement enters the process, we say so rather than presenting the output as a machine result.",
        ],
      },
      {
        heading: "Two kinds of work, two evidence standards",
        paragraphs: [
          "We do not use one method for everything. An automated audit and a human review produce different kinds of conclusion, and a report should make clear which one you are reading.",
        ],
        table: {
          caption: "What each kind of work can and cannot establish",
          columns: ["Work", "How the conclusion is reached", "What is recorded", "What it cannot establish"],
          rows: [
            [
              "Ordo Signal website audit",
              "Documented rules applied to the HTML the server returns; the automated report is delivered separately from the founder's review practice",
              "Address, status, response size, observed value, criterion and recoverable points for every finding",
              "Whether the advice on the site is correct, or how an AI system ranks or recommends it",
            ],
            [
              "Meriden readiness review",
              "A person reads the records and arrangements agreed in the scope and records what they show",
              "Scope, evidence supplied, gap, consequence and owner",
              "A statutory audit opinion, certification or an inspection outcome",
            ],
            [
              "Implementation guides",
              "Written guidance taken from published sources, with the source named",
              "Source, date, scope and limitation",
              "That a particular organisation has implemented the guidance",
            ],
          ],
        },
      },
      {
        heading: "How evidence is collected",
        bullets: [
          "We request each public address and record the final URL, HTTP status, response size, date and time.",
          "We read the server-delivered HTML: title, meta description, main heading, canonical address, structured data, headings, lists and tables.",
          "We fetch robots.txt, sitemap.xml and llms.txt where they exist, and record what they say about named crawlers and listed addresses.",
          "We parse structured data rather than assuming it is present because a template or plugin claims to add it.",
          "We do not execute JavaScript. Content that appears only after client-side rendering is outside the audit and is reported as outside scope.",
          "An address in a sitemap is not treated as an assessed page unless it returns a readable HTML response. A 404 is recorded as not found, not as a content failure.",
        ],
        note: "Every report states whether it describes a captured snapshot or the live site. We do not mix the two. A snapshot audit describes the moment it was captured, and we do not present later changes as if the original report had seen them.",
      },
      {
        heading: "How pages are selected",
        paragraphs: [
          "The homepage is always assessed. Further pages are taken from internal links and the sitemap in this order: service and offer pages, pages that carry evidence for those offers, author and about pages, then contact and legal pages.",
          "Each plan has a page limit: 50 distinct public pages on the free check and the Business report, 250 on Extended and 500 on Ecommerce. The report prints the limit, the number of eligible addresses discovered and the number assessed, so a buyer can tell how much of the site was covered.",
          "Where a site has fewer eligible pages than the limit, the crawl ends and says so. Where a site has more, the report states which pages were assessed and which were not.",
        ],
        note: "A page limit is a coverage statement, not a sample size calculated for statistical significance. We do not present an audit as a survey of a population.",
      },
      {
        heading: "How findings are scored",
        paragraphs: [
          "Each check has a defined criterion and a points value. The five areas and their maximum points are set out below and total 100.",
          "Only checks with enough evidence to decide them count towards the score. If we cannot observe what a check requires, the check is excluded rather than scored as a failure. The report shows the points earned and the maximum available in each area.",
          "A grade requires verified evidence covering at least 60% of the rubric weight. This is an evidence-coverage threshold, not a minimum score: a sufficiently evidenced site can receive a low score and still be graded. The report also prints the score band beside the letter; the published example report shows C for 55–69.9.",
          "Priority is set by the points a fix can recover: high is six points or more, medium is three to under six, and low is under three. That is why a small technical fix can outrank a longer piece of writing.",
          "The score is a rubric result. It is not a measurement of how an AI assistant ranks or recommends a business, and it is not a legal or regulatory assessment.",
        ],
        table: {
          caption: "Scoring areas and maximum points",
          columns: ["Area", "Maximum points", "What it tests"],
          rows: [
            ["Access to your site", "28", "Whether search tools can open the pages and find their way around"],
            ["Clarity of your content", "24", "Whether a tool can pick out a direct answer from the page"],
            ["Business identity", "16", "Whether it is clear which business provides the service and who wrote the advice"],
            ["Evidence for your claims", "20", "Whether figures, examples and original sources support what the page says"],
            ["How current your advice is", "12", "Whether a reader can tell when guidance was published or last reviewed"],
          ],
        },
        note: "The rubric is versioned. The published example report records ordo_signal.rubric.v2 v2.1.0, with SHA-256 values for the scoring rules and the audit record. Reports are only comparable where they used the same version.",
      },
      {
        heading: "Human review and automated delivery",
        paragraphs: [
          "Phillip Inzaghi currently reviews every Ordo Signal report. This is the founder's review practice; it is not a promise that review or approval takes place before customer delivery.",
          "The £297 self-serve report is generated and delivered automatically after payment clears and the delivery email is confirmed. Sales receives a BCC copy of the same report. Automated delivery does not wait for operator approval.",
          "The purchase includes the automated assessment and Design A PDF. Human review is not a contracted component of that offer. Any separately commissioned human review or implementation work must have its own agreed scope.",
          "If a review identifies an error, the correction and refund provisions in the purchase terms apply. Questions about findings can be sent to sales@axiomordo.com.",
        ],
      },
      {
        heading: "Handling uncertainty",
        bullets: [
          "A blocked request is reported as blocked. It is not reported as a missing page.",
          "Not found in the snapshot is not the same as not present on the live site.",
          "An automated check is an indicator that a reader or a search tool may struggle. It is not proof that they will.",
          "Where a conclusion depends on facts we cannot see, the report states the assumption instead of resolving it silently.",
          "A grade describes the assessed pages under the published rubric. It does not describe the business, the quality of its advice or its compliance.",
        ],
        paragraphs: [
          "If you think a finding is wrong, ask for its evidence. Each finding carries the observation and criterion used. If we got it wrong, we will correct the report; the Signal purchase terms also provide for a full refund where a report is missing, unusable or materially different from what was ordered.",
        ],
      },
      {
        heading: "Worked example: from observation to conclusion",
        paragraphs: [
          "This example is taken from the [published example report](/signal/sample-report.html), which uses a fictional business and labels itself as fictional. Nothing in it is a claim about a real client.",
        ],
        table: {
          caption: "One finding, traced from observation to action",
          columns: ["Step", "Recorded in the example report"],
          rows: [
            [
              "Observation",
              "robots.txt allows Bingbot, ChatGPT-User, Claude-User, ClaudeBot, Google-Extended, Googlebot and PerplexityBot; it blocks CCBot, GPTBot and OAI-SearchBot.",
            ],
            [
              "Criterion",
              "The parsed allow or deny result for each named retrieval agent, taken from the served robots.txt.",
            ],
            [
              "Conclusion",
              "The site is reachable by some retrieval tools and not others. A buyer who asks an assistant that uses OAI-SearchBot may not be shown the page, even though the page is live.",
            ],
            [
              "Action and priority",
              "Allow retrieval agents, and block training agents separately if licensing requires it. Six points are available, so the fix is ranked high.",
            ],
            [
              "Limit",
              "The finding describes crawler permission at the time of the snapshot. It does not show how any assistant actually answered a question.",
            ],
          ],
        },
        after: [
          "A second example from the same report is a missing canonical address on one of seven sampled pages. The criterion is that each page carries a unique title, a summary, exactly one main heading and a canonical address; five of seven pages carried all four. The conclusion is that four points are recoverable, so the fix is medium priority. A reader can re-run the same check on the named page and get the same result.",
          "That is the test we apply to our own conclusions: can somebody else repeat the observation and see why it led to that action?",
        ],
      },
      {
        heading: "Corrections and change control",
        bullets: [
          "Rubric changes are versioned. A report names the version and hashes, so later reports are not compared with earlier ones as though nothing changed.",
          "When a published page is corrected, we update the page and its last-reviewed date. Material corrections are described on the page rather than made silently.",
          "When a bought report contains an error we caused, the purchase terms allow correction or a full refund.",
          "Questions about a finding, a method or a correction go to [sales@axiomordo.com](mailto:sales@axiomordo.com).",
        ],
      },
    ],
    related: [
      ["Authority and evidence policy", "/company/authority-policy"],
      ["Case studies", "/resources/case-studies"],
      ["Security", "/trust/security"],
      ["Data handling", "/trust/data-handling"],
      ["Ordo Signal", "/signal"],
      ["Contact", "/contact"],
    ],
  },

  "/company/authority-policy": {
    eyebrow: "Company",
    title: "Authority and evidence policy",
    description:
      "AxiomOrdo's source hierarchy, how sources are verified, how conflicting sources are handled, who reviews the work and how corrections are made.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Published pages, guides and paid deliverables",
    actions: [
      ["Read the methodology", "/company/methodology"],
      ["Report a correction", "mailto:sales@axiomordo.com?subject=Correction"],
    ],
    sections: [
      {
        heading: "Purpose and scope",
        paragraphs: [
          "This policy sets out how AxiomOrdo decides what counts as an authority, how a source is verified, what happens when sources conflict, who reviews the work and how corrections are handled.",
          "It applies to published pages, guides and paid deliverables. It does not apply to a client's own documents: the client remains the authority for their operations, records and management system.",
          "Nothing here is legal advice. Where a decision has legal consequences, the applicable text and professional advice for the jurisdiction govern.",
        ],
      },
      {
        heading: "Source hierarchy",
        paragraphs: [
          "Sources are ranked by legal force. Two things rank a source within its level: how specific it is to the question, and whether it is current for the jurisdiction and date in question. A specific current provision outranks a general one.",
        ],
        table: {
          caption: "The hierarchy used in AxiomOrdo material",
          columns: ["Rank", "Source type", "How it is used", "Example"],
          rows: [
            [
              "1",
              "Legislation and binding instruments",
              "Treated as the requirement itself, identified at provision level",
              "An Act, statutory instrument, regulation or retained EU law",
            ],
            [
              "2",
              "Decisions and notices of a regulator or court",
              "Treated as binding on the parties and matters they decide",
              "An enforcement notice or a court judgment",
            ],
            [
              "3",
              "Official guidance from a regulator or government department",
              "Used to explain how a requirement is understood and applied, not as the requirement itself",
              "Home Office fire safety guidance",
            ],
            [
              "4",
              "Recognised standards and international instruments",
              "Used where adopted by law or contract, or as a recognised benchmark",
              "ISO or EN standards, IMO instruments",
            ],
            [
              "5",
              "Industry guidance and codes",
              "Used as an indication of accepted practice, labelled as such",
              "Trade-body guidance",
            ],
            [
              "6",
              "AxiomOrdo interpretation and commentary",
              "Our reasoning, clearly labelled and never presented as authority",
              "An explainer or a worked example",
            ],
          ],
        },
      },
      {
        heading: "How a source is verified",
        steps: [
          "Identify the issuing body and the instrument, including its number, version and any amendment.",
          "Confirm the jurisdiction and the date it applies from, including commencement and transition periods.",
          "Retrieve the text from the publisher or an official register rather than relying on a secondary summary.",
          "Record the address, the date accessed and the provision relied on.",
          "Check whether a later instrument, amendment or guidance has replaced it.",
          "Where the consequence matters, check the interpretation against a second authoritative source before publishing.",
          "Label the conclusion with its source type and date.",
        ],
        note: "A link records where a statement comes from. It is not evidence that the statement is correct: the cited passage has to support the wording that is published.",
      },
      {
        heading: "When sources conflict",
        bullets: [
          "The hierarchy is applied first. A binding provision prevails over official guidance, and official guidance prevails over industry practice or our own view.",
          "Within the same level, the more specific and the more recent source prevails for the question at issue.",
          "If the conflict cannot be resolved from the sources, we state both positions, what turns on the difference and the practical consequence for the reader. We do not choose silently.",
          "If a conflict affects a paid deliverable, the reviewer decides whether to proceed on a stated assumption or pause until the position is clear. The assumption is recorded in the deliverable.",
          "We do not average conflicting sources into a middle position.",
        ],
      },
      {
        heading: "Who reviews the work",
        paragraphs: [
          "Phillip Inzaghi is AxiomOrdo's founder, director and current reviewer. He is responsible for the source hierarchy, the published conclusion and the correction decision.",
          "Phillip currently reviews every Ordo Signal report. The self-serve report is delivered automatically, and this review practice is not a pre-delivery approval gate or a contracted human-review service. A Meriden review records the agreed scope, the evidence supplied and the reviewer's conclusion.",
          "Material pages state an owner and a last-reviewed date. We are adding these records to older pages rather than back-dating them.",
          "We do not claim independent peer review. Where a conclusion needs a specialist or legal opinion outside our competence, we say so and refer the reader rather than guess.",
        ],
      },
      {
        heading: "Corrections",
        steps: [
          "Send the page address, the statement you believe is wrong and, where possible, the source that shows it to sales@axiomordo.com.",
          "We check the point against the hierarchy and reply by email. We do not promise a fixed response time.",
          "If the statement is wrong or unsupported, we correct it, update the last-reviewed date and record what changed. Material corrections are described on the page.",
          "If the point is a difference of interpretation rather than an error, we say so and explain the basis for the published position.",
          "For a paid Ordo Signal report, the purchase terms provide for correction, or a full refund, where the report is missing, unusable or materially different from what was ordered.",
        ],
        note: "We do not remove a finding because it is inconvenient. We correct it when it is wrong, and explain it when it is contested.",
      },
      {
        heading: "Worked example: an out-of-date threshold",
        paragraphs: [
          "A published statement says a written fire risk assessment is only required once a business employs five or more people. The hierarchy puts the Fire Safety Order first and official Home Office guidance second. The recording requirement changed on 1 October 2023.",
          "The conclusion is that the five-employee threshold is out of date for premises covered by the Order. The action is to correct the service page, and to keep any dated article that explains the old rule only with a visible note and a link to current guidance.",
          "The limit is jurisdictional: the conclusion applies to England and Wales and to premises within the Order's scope. It is not a statement about every fire-safety regime.",
          "The full check is published as [a Signal guidance note](/signal/fire-risk-assessment-five-employee-rule.html).",
        ],
      },
    ],
    related: [
      ["Methodology", "/company/methodology"],
      ["Security", "/trust/security"],
      ["Data handling", "/trust/data-handling"],
      ["Responsible disclosure", "/trust/responsible-disclosure"],
      ["Contact", "/contact"],
    ],
  },
};
