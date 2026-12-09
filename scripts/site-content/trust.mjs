// Authored page content for the trust centre.
// Claims are limited to what the published notices, the AO-PDF governance
// files, the Signal terms and the deployed configuration support. Where a fact
// is not established, the page says so.

export const trustDocuments = {
  "/trust": {
    eyebrow: "Trust centre",
    title: "Trust, security and data handling by product",
    description:
      "The trust documents for AxiomOrdo's public services: security, data handling, availability, subprocessors, AI governance and responsible disclosure.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "The corporate website, Ordo Signal, AO-PDF and the Meriden, Gate Zero and ARDS destinations",
    actions: [
      ["Read the security position", "/trust/security"],
      ["Read the data handling position", "/trust/data-handling"],
    ],
    sections: [
      {
        heading: "What this section answers",
        paragraphs: [
          "AxiomOrdo runs several public services, and they do not process the same data or carry the same commitments. These pages answer the questions separately rather than bundling everything into one general assurance.",
        ],
        table: {
          caption: "Trust documents and the question each one answers",
          columns: ["Page", "Question it answers"],
          rows: [
            ["Security", "What controls can we evidence for each service, and which certifications do we not hold?"],
            ["Data handling", "What does each product process, where does it go, and how long is it kept?"],
            ["Availability", "What is the delivery target for each service, and what is not promised?"],
            ["Subprocessors", "Which third parties are involved, and what are they used for?"],
            ["AI governance", "Where does human review sit, and what do we not claim about AI?"],
            ["Privacy", "The legal notice for personal data on the corporate website."],
            ["Responsible disclosure", "How to report a security or evidence-integrity concern."],
          ],
        },
      },
      {
        heading: "How these pages are written",
        bullets: [
          "Every statement is scoped to a named product. A control that exists in AO-PDF is not presented as a control over the corporate website.",
          "Where a fact is not established, the page says so instead of filling the gap with a general assurance.",
          "The pages state which certifications and independent tests we do not have.",
          "Each page carries an owner and a last-reviewed date.",
        ],
      },
      {
        heading: "Known gaps",
        bullets: [
          "We do not hold ISO/IEC 27001 or SOC 2 certification, and this section does not claim either.",
          "No third-party penetration test of these services has been published.",
          "Vercel delivery and security log retention has not been verified to a fixed maximum.",
          "Ordo Signal does not yet have a standalone privacy notice. Its checkout states the purchase terms, and the data handling page describes what can currently be evidenced.",
          "The Document Assurance public Trial is live. Pro workspace access is separate.",
        ],
      },
    ],
    related: [
      ["Security", "/trust/security"],
      ["Data handling", "/trust/data-handling"],
      ["Availability", "/trust/availability"],
      ["Subprocessors", "/trust/subprocessors"],
      ["AI governance", "/trust/ai-governance"],
      ["Privacy notice", "/legal/privacy"],
    ],
  },

  "/trust/security": {
    eyebrow: "Trust centre",
    title: "Security: verified controls by product",
    description:
      "What security controls AxiomOrdo can evidence for the corporate website, Ordo Signal and AO-PDF, and which certifications and tests we do not hold.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Corporate website, Ordo Signal and AO-PDF",
    actions: [
      ["Report a security concern", "mailto:sales@axiomordo.com?subject=Security"],
      ["Read the data handling position", "/trust/data-handling"],
    ],
    sections: [
      {
        heading: "Scope and status",
        paragraphs: [
          "Security practice differs across the products, so this page is set out by product. Meriden Compliance, Gate Zero and ARDS are separate destinations with their own notices.",
        ],
        table: {
          caption: "Public services and what AxiomOrdo operates",
          columns: ["Service", "Where it runs", "What AxiomOrdo operates", "Status"],
          rows: [
            ["Corporate website", "Vercel", "The static pages, build and deployment", "Live"],
            ["Ordo Signal", "Vercel landing pages and a Google Cloud application in europe-west2", "The audit service and report delivery", "Live: free check and paid reports"],
            ["AO-PDF", "Static export on Vercel", "The application pages; document processing happens in your browser", "Live: thirteen browser workflows"],
            ["Meriden Compliance", "www.meridencompliance.com", "A separate site and shop with its own notices", "Live"],
            ["Gate Zero", "gate-zero.tech", "A separate pilot destination", "By enquiry"],
            ["Document Assurance", "www.axiomordo.com/da/", "Preview and download a SAMPLE Word document", "Public Trial"],
          ],
        },
      },
      {
        heading: "Transport and response headers",
        paragraphs: [
          "The corporate website, AO-PDF and the Signal landing pages are served over HTTPS by Vercel. The Signal application itself is served over HTTPS by Google Cloud. We do not operate a separate origin server for the corporate website or AO-PDF.",
          "AO-PDF sends a Content-Security-Policy that restricts scripts to the same origin, one named inline script hash and Vercel's preview toolbar; blocks framing, plugins and form posts to other origins; and denies camera, microphone, geolocation, payment and USB access. It also sends X-Content-Type-Options: nosniff, Referrer-Policy: no-referrer and same-origin cross-origin policies.",
          "The corporate pages and the Signal landing pages do not currently send the same header set or a site-wide Content-Security-Policy. They are static HTML and load no third-party script unless you allow optional analytics on a page that offers it.",
        ],
        note: "Optional Microsoft Clarity analytics loads only after a visitor selects Allow analytics on the homepage or the Signal landing page. Advertising storage is denied.",
      },
      {
        heading: "Access and change control",
        bullets: [
          "Website source and configuration are held in a version-controlled repository. Changes are reviewed as commits rather than edited on the live host.",
          "The repository's Company Site Gate runs the build, the Google Start checks, the Meriden canonical and migration checks, the Signal checks and the breadcrumb checks in GitHub Actions. CodeQL analysis runs separately.",
          "Production deployment credentials are held by the founder and director.",
          "The corporate website has no customer login, no customer database and no payment flow.",
          "AO-PDF has no server-side document store. Document bytes are processed in the browser.",
        ],
      },
      {
        heading: "Data minimisation",
        bullets: [
          "AO-PDF processes document bytes locally and sends only bounded analytics events: the tool, the outcome, a rounded duration and a governed error code.",
          "The corporate website does not load advertising, tag-manager or session-recording scripts by default.",
          "Ordo Signal uses Google sign-in and stores the verified email address and an account identifier derived from the Google account identifier. It also stores the website address, check history and the delivery details needed to send a paid report.",
          "We do not sell enquiry information or treat an enquiry as a marketing subscription.",
        ],
      },
      {
        heading: "What we do not claim",
        bullets: [
          "This page does not claim ISO/IEC 27001, SOC 2 or Cyber Essentials certification. If a certification is obtained, the certificate details will be published here.",
          "No third-party penetration test of these services has been published.",
          "There is no security SLA and no bug bounty programme.",
          "We do not claim that every provider log is retained for a fixed period; that limitation is stated on the data handling page.",
        ],
      },
      {
        heading: "Reporting a concern",
        paragraphs: [
          "Email [sales@axiomordo.com](mailto:sales@axiomordo.com) with Security in the subject line. Include the address, the time and what you observed. Do not include customer documents, credentials or personal data in a first message.",
          "We will reply by email. We do not publish a response-time commitment, and we do not offer a telephone incident line.",
        ],
      },
    ],
    related: [
      ["Data handling", "/trust/data-handling"],
      ["Availability", "/trust/availability"],
      ["Subprocessors", "/trust/subprocessors"],
      ["Responsible disclosure", "/trust/responsible-disclosure"],
      ["Privacy notice", "/legal/privacy"],
    ],
  },

  "/trust/data-handling": {
    eyebrow: "Trust centre",
    title: "Data handling: what each product processes",
    description:
      "What data each AxiomOrdo service processes, where it is processed, how long it is retained and which notice governs it, including known gaps.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Corporate website, Ordo Signal, AO-PDF and separate destinations",
    actions: [
      ["Read the privacy notice", "/legal/privacy"],
      ["Ask a data question", "mailto:sales@axiomordo.com?subject=Data%20handling"],
    ],
    sections: [
      {
        heading: "How to read this page",
        paragraphs: [
          "The products process different data and are governed by different notices. This page summarises what can currently be evidenced. The notice for the service you use is the operative document; where this summary and a notice differ, the notice governs.",
        ],
      },
      {
        heading: "What is processed, where and for how long",
        table: {
          caption: "Data handling by service",
          columns: ["Service", "Data", "Where it is processed", "Retention", "Notice"],
          rows: [
            [
              "Corporate website",
              "IP address, requested URL, browser information and request time in provider logs",
              "Vercel",
              "No verified fixed maximum; controlled by the provider",
              "Website privacy notice",
            ],
            [
              "Email enquiries",
              "Your email address, message and anything you choose to include",
              "Your email provider and ours",
              "While needed for the enquiry or relationship, and for legal obligations; no fixed period is stated",
              "Website privacy notice",
            ],
            [
              "Optional analytics",
              "Clicks, scrolling and session replays, page and device information, pseudonymous identifiers",
              "Microsoft Clarity",
              "Recordings normally 30 days; your analytics choice is stored for up to 180 days",
              "Cookie notice",
            ],
            [
              "Ordo Signal free check",
              "Google sign-in account data: verified email address and an account identifier derived from your Google identifier; session data, the website address you enter, check history and public pages fetched from it",
              "Google sign-in and the Google Cloud application in europe-west2; Vercel serves the landing page",
              "Free-check input retention has not been separately published; ask us for the position before submitting a sensitive address",
              "Website privacy notice, and the Signal checkout terms for a paid report",
            ],
            [
              "Ordo Signal paid report",
              "Delivery email address, order and payment reference, audit record and report",
              "Google Cloud application, Stripe for checkout and Resend for report email delivery",
              "Order and payment records are kept as required for tax and accounting; the report is delivered by email, with a copy to sales",
              "Signal purchase terms",
            ],
            [
              "AO-PDF",
              "Document bytes stay in your browser. A tab-scoped history records the operation, completion time, source count and result classification. Analytics events carry the tool, outcome, rounded duration and error code.",
              "Your device, plus Vercel Analytics and Speed Insights for the bounded events",
              "Tab session storage is cleared when the tab session ends",
              "AO-PDF privacy notice",
            ],
            [
              "Meriden Compliance",
              "Shop orders, checklist sign-ups and review enquiries",
              "www.meridencompliance.com and the Meriden shop",
              "Governed by the Meriden site's notices",
              "Meriden Compliance notices",
            ],
            [
              "Document Assurance",
              "Public Trial: enter text to preview and download a SAMPLE Word document",
              "Document Assurance Trial",
              "See the Trial privacy notice for processing and retention details",
              "Document Assurance Trial privacy notice",
            ],
          ],
        },
      },
      {
        heading: "What we do not do",
        bullets: [
          "We do not upload AO-PDF document contents to an AxiomOrdo server, and we do not retain generated files.",
          "Card details are entered in the Ordo Signal checkout, not on axiomordo.com pages.",
          "We do not enable advertising storage or send customer identifiers to analytics.",
          "We do not sell enquiry information, and using the website does not create a marketing subscription.",
          "We do not run automated decision-making with legal or similarly significant effects about website visitors.",
        ],
      },
      {
        heading: "Access, correction and deletion",
        paragraphs: [
          "Send requests to [sales@axiomordo.com](mailto:sales@axiomordo.com). Depending on the circumstances you can request access, correction, erasure, restriction or portability, and object to processing based on legitimate interests. These rights have legal conditions and exceptions, and we may need enough information to verify identity and locate the record.",
          "You can complain to the Information Commissioner's Office at [ico.org.uk/make-a-complaint](https://ico.org.uk/make-a-complaint/). AxiomOrdo Ltd is registered with the ICO under reference ZC216112.",
        ],
      },
      {
        heading: "International processing",
        paragraphs: [
          "Hosting and email providers may process information outside the United Kingdom. This page does not assert that all processing stays in the UK. Ask us for the provider, processing location and transfer safeguard relevant to your enquiry.",
        ],
      },
      {
        heading: "Known gaps",
        bullets: [
          "Vercel delivery and security log retention has not been confirmed to a verified maximum.",
          "Ordo Signal does not yet have a standalone privacy notice. The corporate notice covers the Signal landing page and its optional analytics; the checkout states the purchase terms for a paid report.",
          "Retention of a free-check website address has not been separately published.",
          "The Document Assurance Trial has its own privacy notice.",
        ],
        note: "We would rather state these gaps than imply a retention schedule we cannot evidence. Each will be closed and recorded here when the position is confirmed.",
      },
    ],
    related: [
      ["Security", "/trust/security"],
      ["Availability", "/trust/availability"],
      ["Subprocessors", "/trust/subprocessors"],
      ["Privacy notice", "/legal/privacy"],
      ["Cookie notice", "/legal/cookies"],
      ["AO-PDF privacy", "/ao-pdf/privacy/"],
    ],
  },

  "/trust/availability": {
    eyebrow: "Trust centre",
    title: "Availability: delivery targets, support and limits",
    description:
      "What each AxiomOrdo service promises about availability and delivery, what is best effort, and how incidents and delays are communicated.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Corporate website, Ordo Signal, AO-PDF and engagement work",
    actions: [
      ["Read the Signal offer", "/signal"],
      ["Report a service problem", "mailto:sales@axiomordo.com?subject=Service%20problem"],
    ],
    sections: [
      {
        heading: "What is promised, by service",
        paragraphs: [
          "AxiomOrdo does not offer a general uptime SLA. The commitments that do exist are specific, and they are set out here rather than implied by a marketing claim.",
        ],
        table: {
          caption: "Availability and delivery by service",
          columns: ["Service", "Commitment", "Support", "What is not promised"],
          rows: [
            [
              "Corporate website",
              "Best effort. Pages may be updated, suspended or withdrawn.",
              "Email",
              "Uptime, uninterrupted access or that every page remains available",
            ],
            [
              "Ordo Signal free check",
              "Best effort, dependent on Vercel and the Google Cloud application",
              "Email",
              "Uptime, a response time, or that a check completes for every address",
            ],
            [
              "Ordo Signal paid report",
              "PDF delivered within two UK working days after payment clears and the delivery email is confirmed. If the report is missing, unusable or materially different from what was ordered, we correct it or refund it in full.",
              "Email to the delivery address and sales",
              "A ranking improvement, an implementation service, or delivery before payment clears",
            ],
            [
              "AO-PDF",
              "Available when the page loads. Processing runs in your browser.",
              "Email",
              "That a device can complete an operation within the estimated memory limit, or recovery of an unsaved file",
            ],
            [
              "Meriden readiness review",
              "Timetable agreed in writing before work begins",
              "Email and the agreed engagement route",
              "A completion date before scope and fee are agreed",
            ],
            [
              "Gate Zero pilot",
              "By enquiry only",
              "Email",
              "Availability of the pilot or a place in it",
            ],
            [
              "Document Assurance",
              "Public Trial: preview and download a SAMPLE Word document",
              "Public Trial page",
              "Pro access or a production processing commitment",
            ],
          ],
        },
      },
      {
        heading: "Incidents and communication",
        bullets: [
          "We do not publish a public status page at present.",
          "If a paid report is delayed, we contact the buyer at the delivery address and give a revised date or a refund.",
          "If a public service is unavailable, we note it on the affected page or in the place where the service is offered.",
          "If an incident affects personal data or the integrity of evidence, we update the security and data handling pages and contact affected buyers directly.",
          "There is no telephone support or incident line. Email is the support route.",
        ],
      },
      {
        heading: "Maintenance and change",
        paragraphs: [
          "There is no fixed maintenance window. The corporate website and AO-PDF are static deployments, so a change is published by replacing the built output. We do not schedule downtime for routine content changes.",
          "Static deployment reduces, but does not remove, the chance of a brief inconsistency while a new build is served. We do not claim that a deployment is invisible to visitors.",
        ],
      },
      {
        heading: "Dependencies",
        bullets: [
          "Vercel provides hosting and delivery for the website, Signal landing pages and AO-PDF.",
          "Google Cloud, in the europe-west2 region, runs the Ordo Signal application.",
          "Resend delivers Signal report emails to the buyer and Sales. Mailbox providers carry and store correspondence.",
          "Stripe processes Signal checkout payments under the purchase terms.",
          "An outage at a provider can interrupt a service that AxiomOrdo does not control. No standby mirror of the website is published.",
        ],
      },
      {
        heading: "Telling us about a problem",
        paragraphs: [
          "Email [sales@axiomordo.com](mailto:sales@axiomordo.com) with the address, the time and what you saw. For a paid report, include the order reference. We will reply by email; we do not promise a fixed response time.",
        ],
      },
    ],
    related: [
      ["Security", "/trust/security"],
      ["Data handling", "/trust/data-handling"],
      ["Subprocessors", "/trust/subprocessors"],
      ["Ordo Signal", "/signal"],
      ["Website terms", "/legal/terms"],
    ],
  },

  "/trust/subprocessors": {
    eyebrow: "Trust centre",
    title: "Subprocessors and third-party services",
    description:
      "The third-party providers used to deliver AxiomOrdo's public services, what each one does, and where its processing is located.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Corporate website, Ordo Signal and AO-PDF",
    actions: [
      ["Read the data handling position", "/trust/data-handling"],
      ["Ask for the current list", "mailto:sales@axiomordo.com?subject=Subprocessors"],
    ],
    sections: [
      {
        heading: "Current providers",
        paragraphs: [
          "The table lists the providers that can be identified for the public services. It is a working summary, not a complete register of every supplier used in the business. Ask us for the current position before relying on it in a procurement decision.",
        ],
        table: {
          caption: "Providers used to deliver the public services",
          columns: ["Provider", "Service", "Purpose", "Location", "Notes"],
          rows: [
            ["Vercel", "Corporate website, Signal landing pages, AO-PDF", "Hosting, delivery, request logs, platform security", "Global edge network", "Named in the website privacy notice"],
            ["Microsoft", "Optional Microsoft Clarity", "Consent-based analytics: clicks, scrolling, session replay", "Provider-operated global service", "Loaded only after Allow analytics; advertising storage denied"],
            ["Google Cloud", "Ordo Signal application", "Runs the free check and report application", "europe-west2 (London)", "The provider may process supporting data elsewhere"],
            ["Google", "Ordo Signal sign-in", "Verifies the account identifier and email used for authentication", "Provider-operated service; no UK-only processing claim", "The application requests openid and email scopes"],
            ["Resend", "Ordo Signal report delivery", "Sends the report attachment to the buyer with a BCC copy to Sales", "Provider processing locations have not been verified here", "Receives recipient addresses, email content and the PDF attachment"],
            ["Mailbox providers", "Enquiries and received reports", "Carry and store correspondence in sender and recipient mailboxes", "Depends on the mailbox provider", "Separate from Resend report dispatch"],
            ["Stripe", "Ordo Signal checkout", "Processes payment for paid reports", "Provider processing locations have not been verified here", "Card details are entered in Stripe Checkout; Signal records order and payment references"],
          ],
        },
      },
      {
        heading: "Separate destinations",
        paragraphs: [
          "Meriden Compliance, Gate Zero and ARDS are separate websites. Their providers and notices are published by those sites and are not covered by this list.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We update this page when a provider is added or removed for a public service. If a change affects how personal data is processed, we also update the privacy notice and the data handling page.",
        ],
      },
    ],
    related: [
      ["Data handling", "/trust/data-handling"],
      ["Security", "/trust/security"],
      ["Privacy notice", "/legal/privacy"],
      ["Cookie notice", "/legal/cookies"],
    ],
  },

  "/trust/ai-governance": {
    eyebrow: "Trust centre",
    title: "AI governance: human review and bounded claims",
    description:
      "Where human review sits in AxiomOrdo's audits and reviews, what our AI-related work does and does not claim, and how outputs are limited.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "Ordo Signal, Meriden AI governance work and published material",
    actions: [
      ["Read the methodology", "/company/methodology"],
      ["Read maritime AI governance", "/meriden/ai-governance"],
    ],
    sections: [
      {
        heading: "Where AI appears in our work",
        paragraphs: [
          "AxiomOrdo does not sell an AI system, and we do not certify AI tools. AI appears in two places: our audits examine whether AI search tools can reach and understand a client's public pages, and our Meriden work helps maritime teams control AI use inside a management system.",
          "The audit itself is not an AI ranking measurement. Ordo Signal applies documented checks to server-delivered HTML and reports the observed values. The published example report states that scoring uses a published rubric and observed page signals, not measured AI-engine rankings.",
        ],
      },
      {
        heading: "Human review",
        bullets: [
          "Phillip Inzaghi currently reviews every Ordo Signal report. The self-serve report is delivered automatically with a BCC copy to Sales; delivery does not wait for operator approval. This review practice does not add a contracted human-review service to the automated purchase.",
          "A Meriden review conclusion is recorded against the agreed scope and signed by the reviewer. It is not generated automatically from a document upload.",
          "No automated decision with legal or similarly significant effects is made about a person.",
          "A finding that depends on facts we cannot observe is stated as a limit, not resolved by inference.",
        ],
      },
      {
        heading: "What we do not claim",
        bullets: [
          "We do not claim that a website change will make an AI assistant cite or recommend a business.",
          "We do not claim that a passing check means the advice on a page is correct, lawful or safe.",
          "We do not certify that a client's AI use is compliant, and we do not approve an AI tool for use.",
          "We do not present a rubric score as a measure of AI visibility in a live assistant.",
        ],
      },
      {
        heading: "Client AI governance work",
        paragraphs: [
          "Meriden's AI governance material covers permitted use, confidentiality, pilot controls, human review, evidence retention and management review. It is guidance for a management system, not a legal opinion or a certification. The scope and deliverables are set out on the [maritime AI governance page](/meriden/ai-governance).",
        ],
      },
    ],
    related: [
      ["Methodology", "/company/methodology"],
      ["Maritime AI governance", "/meriden/ai-governance"],
      ["Security", "/trust/security"],
      ["Authority and evidence policy", "/company/authority-policy"],
    ],
  },

  "/trust/responsible-disclosure": {
    eyebrow: "Trust centre",
    title: "Responsible disclosure",
    description:
      "How to report a security, privacy or evidence-integrity concern about an AxiomOrdo service, what to include and what we will do.",
    owner: "Phillip Inzaghi, founder and director",
    updated: "8 December 2026",
    scope: "AxiomOrdo public services",
    actions: [
      ["Report a concern", "mailto:sales@axiomordo.com?subject=Security%20disclosure"],
      ["Read the security position", "/trust/security"],
    ],
    sections: [
      {
        heading: "What to report here",
        bullets: [
          "A vulnerability in a public AxiomOrdo service.",
          "A privacy concern about data processed by a service.",
          "An evidence-integrity concern: a published finding, report or claim that is not supported by its stated evidence.",
        ],
      },
      {
        heading: "How to report it",
        paragraphs: [
          "Email [sales@axiomordo.com](mailto:sales@axiomordo.com) with Security disclosure in the subject line. Include the address or service, the time, what you observed and how it could be reproduced. A short, precise report is more useful than a long one.",
          "Do not send customer documents, credentials, personal data or material that is not yours. Do not access, modify or retain data that is not yours, and do not disrupt a service while testing.",
        ],
      },
      {
        heading: "What happens next",
        bullets: [
          "We acknowledge the report by email.",
          "We investigate and tell you the outcome, including if we conclude there is no issue.",
          "If a fix is needed, we deploy it and record the change. Where a published claim is affected, we correct the page and its review date.",
          "We do not publish a response-time commitment or a reward programme.",
        ],
      },
      {
        heading: "Good-faith research",
        paragraphs: [
          "We will not pursue legal action against someone who reports a concern in good faith, stays within the limits above and gives us a reasonable opportunity to respond before publishing. That statement does not authorise testing that affects other customers, availability or data.",
        ],
      },
    ],
    related: [
      ["Security", "/trust/security"],
      ["Data handling", "/trust/data-handling"],
      ["Privacy notice", "/legal/privacy"],
      ["Contact", "/contact"],
    ],
  },
};
