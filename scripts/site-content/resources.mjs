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
              "[Maritime EU ETS and MRV evidence guide](/resources/guides/eu-ets-maritime) / [Fictional demo](/samples/maritime-ets.html)",
              "Guide and demonstration",
              "Guide published 28 December 2026; fictional fuel evidence demo published 31 December 2026. Compare original, corrected and incomplete records. No vessel records required.",
            ],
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
    updated: "28 December 2026",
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
              "[Maritime EU ETS in 2027 for 2026 emissions](/resources/guides/eu-ets-maritime)",
              "Fleet, QHSE, commercial and finance teams",
              "28 December 2026",
              "Check ship and voyage scope, reporting deadlines and allowance surrender for 2026 emissions",
            ],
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
  "/resources/guides/eu-ets-maritime": {
    eyebrow: "Maritime · Published 28 December 2026",
    title: "Maritime EU ETS in 2027 for 2026 emissions",
    description: "Prepare verified reports for 2026 emissions by 31 March 2027, or earlier if required, and surrender allowances by 30 September 2027. Check which ships and voyages count.",
    owner: "AxiomOrdo Ltd",
    updated: "28 December 2026",
    modified: "2026-12-30",
    scope: "Fleet, QHSE, commercial and finance teams · EU and EEA shipping",
    actions: [["Work through the voyage example", "/resources/guides/eu-ets-maritime/voyage-example"], ["Read the EU maritime ETS guidance", "https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en"]],
    sections: [
      {
        heading: "What changes on the 2026 account?",
        paragraphs: [
          "The EU Emissions Trading System (ETS) reaches full phase-in for shipping in the 2026 reporting year. Under Article 3gb, the phase-in rate for 2026 is 100% of the verified emissions subject to surrender. First determine which voyages and port activities count. For a typical leg between a covered European port and an outside port, 200 tonnes of CO₂ equivalent contribute 100 tonnes to the obligation.",
          "The 70% step belonged to 2025 emissions surrendered in 2026. For 2026 emissions, include methane and nitrous oxide alongside carbon dioxide. Maritime monitoring, reporting and verification (MRV) has covered all three gases since 2024. Check the gas breakdown before reusing last year’s spreadsheet. See the [ETS Directive 2003/87/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02003L0087-20240301) and [Commission maritime ETS FAQ](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en).",
        ],
      },
      {
        heading: "Put four dates in the 2027 calendar",
        bullets: [
          "31 March • Submit verified 2026 ship reports and, for ETS activity, verified company totals through THETIS-MRV. The administering authority can require earlier reporting, as early as 28 February. Confirm the date and agree a timetable with an independent accredited verifier.",
          "1 April • By this date the prior year’s emissions must appear as verified in the Union Registry. Check beforehand. A missing entry or verification can block the account.",
          "30 June • Check carriage of a valid MRV document of compliance on ships covered by Article 18 that made voyages in the reporting period and call at covered ports.",
          "30 September • Surrender the required allowances in the Union Registry through the responsible shipping company’s Maritime Operator Holding Account (MOHA). A positive balance alone does not complete surrender. Retain the transaction confirmation.",
        ],
        after: [
          "Check the [Commission compliance calendar](https://climate.ec.europa.eu/areas-action/carbon-markets/eu-emissions-trading-system-eu-ets/monitoring-reporting-and-verification_en), [MRV Regulation 2015/757](https://eur-lex.europa.eu/eli/reg/2015/757/2025-01-01/eng/pdf) and [Union Registry Regulation 2019/1122](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02019R1122-20260427) against the instructions for your account.",
        ],
      },
      {
        heading: "Which ships belong in the calculation?",
        paragraphs: [
          "Start with the ship’s certified gross tonnage (GT), activity and actual port calls, regardless of flag. Both MRV and the maritime ETS generally cover ships of 5,000 GT or more transporting cargo or passengers commercially on qualifying voyages. Offshore ships of at least 5,000 GT enter for 2027 emissions, ordinarily surrendered in 2028.",
          "Since 2025, MRV has also covered offshore ships from 400 GT and general cargo ships from 400 to below 5,000 GT. A 4,500 GT general cargo ship can therefore have MRV duties without a 2026 maritime ETS surrender obligation. Confirm the ship category before applying that example.",
          "Warships, fishing and fish-processing ships and certain non-commercial government ships are among the exclusions. Check Article 2 of the [MRV Regulation 2015/757](https://eur-lex.europa.eu/eli/reg/2015/757/2025-01-01/eng/pdf) and the [Commission maritime MRV FAQ](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en) for the full test, particularly for mixed activity.",
        ],
      },
      {
        heading: "Which stops change the voyage boundary?",
        paragraphs: [
          "For a covered ship, normally count all emissions between two covered ports and all emissions within a covered port, including time at berth and movements in port. Count 50% on a voyage between a covered port and an outside port in either direction. Norway and Iceland participate through the EEA. Check each territory and any route-specific derogations, including for certain island services, in the [Commission maritime ETS FAQ](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en).",
          "A port where the ship loads or unloads cargo or embarks or disembarks passengers normally qualifies. Stopping solely to refuel does not split the voyage. Crew relief alone counts for offshore ships, unlike other ships. Keep the record of what actually happened at each stop.",
          "For container ships, a stop at a listed neighbouring container transhipment port does not split the voyage. Abu Qir and Damietta in Egypt joined the list on 10 December 2026. Use the arrival time. A ship arriving on 9 December and leaving on 10 December falls under the earlier list for that stop. See the [port list amendment](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R2562) and [Commission MRV examples](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
        ],
      },
      {
        heading: "Who signs off and who pays?",
        paragraphs: [
          "Start with the registered owner. An International Safety Management (ISM) company that assumes the full ISM responsibilities can also take on ETS and MRV under a documented mandate. Check the ships and effective date in the evidence supplied to the administering authority. Without the required mandate the registered owner remains responsible. See the [Company mandate rules 2023/2599](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32023R2599).",
          "When the responsible company changes, the outgoing company must submit its verified partial report as close to handover as practicable and within three months. Submit through THETIS-MRV before releasing the ship from the outgoing fleet. Each company accounts for its own period. See the [Commission’s handover guidance](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
          "If another party contractually takes responsibility for fuel purchase or ship operation, Article 3gc of the [ETS Directive 2003/87/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02003L0087-20240301) provides for reimbursement of surrender costs. Operation here concerns cargo decisions or route and speed. Check national implementation and the contract. Agree the evidence, price basis, currency, settlement date and correction process. The shipping company retains the surrender duty.",
        ],
      },
      {
        heading: "Three different figures for the same vessel",
        bullets: [
          "MRV records emissions from covered activities. Keep the whole relevant voyage in the monitoring record, including the share outside the ETS calculation.",
          "The EU ETS converts the applicable emissions into an allowance obligation. One EU allowance (EUA) corresponds to one tonne of CO₂ equivalent (tCO₂e).",
          "FuelEU Maritime measures the annual average lifecycle greenhouse gas intensity of energy used on board. Its general threshold is above 5,000 GT for covered commercial ships. The initial reduction is 2% against its reference value from 2025. Check its own scope and reporting cycle in the [Commission FuelEU Maritime guide](https://transport.ec.europa.eu/transport-modes/maritime/decarbonising-maritime-transport-fueleu-maritime_en). An ETS balance cannot establish FuelEU compliance.",
        ],
      },
      {
        heading: "What should you take to the verifier?",
        paragraphs: [
          "Start with the approved monitoring plan and a list of ships and responsibility periods. Pick one voyage and trace port times, cargo operations, fuel records, measurement units and gas factors back to the source. Record gaps and measurement uncertainty. Follow the plan’s data gap procedure and keep the evidence for each correction.",
          "Use the [fuel records checklist](/resources/guides/eu-ets-maritime/reporting-checklist) to trace a day’s readings from the ship to the shore spreadsheet.",
          "Reconcile the ship reports to the company total. Keep the verifier’s findings, reporting receipts and Registry transaction records separately. Use your authorised systems for vessel documents and account details.",
          "Try the [fictional fuel evidence demo](/samples/maritime-ets.html). Compare four precomputed examples and see why a missing day puts a result on hold. You cannot upload vessel records or calculate live emissions.",
          "AxiomOrdo provides this guide for internal preparation. It does not certify emissions, file reports, trade allowances or provide financial advice.",
        ],
      },
      {
        heading: "Does full phase-in cover our entire worldwide fleet?",
        paragraphs: [
          "No. Test each ship, activity and leg first. The phase-in applies to the resulting in-scope amount after the relevant rules and reliefs. See the [Commission maritime ETS FAQ](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en).",
        ],
      },
      {
        heading: "Can finance carry last year’s CO₂ total forward?",
        paragraphs: [
          "No. Reconcile 2026 fuel and activity records with methane and nitrous oxide in CO₂ equivalent as well as CO₂. Confirm the reporting year and the responsible company for each period. See the [Commission maritime MRV FAQ](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
        ],
      },
      {
        heading: "Does the charterer take over surrender by paying for fuel?",
        paragraphs: [
          "Fuel responsibility can affect cost recovery. It does not by itself transfer the company’s Registry duty. Check the mandate and Article 3gc of the [ETS Directive 2003/87/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02003L0087-20240301).",
        ],
      },
    ],
    related: [["All guides", "/resources/guides"], ["EMSA guidance on THETIS-MRV", "https://www.emsa.europa.eu/thetis-mrv.html"]],
  },

  "/resources/guides/eu-ets-maritime/voyage-example": {
    eyebrow: "Maritime · Published 29 December 2026",
    title: "When to apply 50% in a maritime EU ETS voyage",
    description: "A bulk carrier records 1,480 tonnes of CO₂ equivalent. Follow four entries from Halifax to Hamburg to see why 880 tonnes count in this EU ETS example.",
    owner: "AxiomOrdo Ltd",
    updated: "28 December 2026",
    modified: "2026-12-30",
    scope: "Fictional 2026 voyage · Fleet, QHSE and finance teams",
    actions: [["Read the 2027 reporting guide", "/resources/guides/eu-ets-maritime"]],
    sections: [
      {
        heading: "Why halving the total loses 140 tonnes",
        paragraphs: [
          "Only the crossing from Canada to the Netherlands gets the half share in this example. Halving the entire record gives 740 tonnes. That calculation mistakenly halves the emissions in both European ports and on the voyage between them.",
          "Start with the last and next qualifying ports of call. Under the EU Emissions Trading System (ETS), the usual share is half for a voyage between a covered port and an outside port in either direction. Count the full amount between covered ports and within a covered port. Check the port’s jurisdiction and any derogations before applying these rules.",
        ],
      },
      {
        heading: "Follow the cargo from Halifax to Hamburg",
        paragraphs: [
          "A fictional bulk carrier of 18,000 gross tonnage (GT) loads in Halifax, discharges part of its cargo in Rotterdam and unloads the rest in Hamburg. One company is responsible throughout. The three cargo calls qualify, all activity shown falls in 2026 and no special relief applies.",
          "A stop solely to take on fuel during the Atlantic crossing leaves the voyage intact. Keep the emissions during that stop in the crossing total. If the ship also handled cargo, check the call again before drawing the boundary.",
          "These invented figures are in tonnes of CO₂ equivalent (tCO₂e). They already include carbon dioxide, methane and nitrous oxide. Port figures include time at berth and movements inside the port, counted once.",
        ],
        steps: [
          "Halifax to Rotterdam. Of 1,200 tCO₂e, count half, or 600.",
          "Rotterdam port. Count all 40 tCO₂e.",
          "Rotterdam to Hamburg. Both ports are covered, so count all 220 tCO₂e.",
          "Hamburg port. Count all 20 tCO₂e.",
        ],
        after: [
          "Add 600 + 40 + 220 + 20 to get 880 tCO₂e. The other 600 tonnes on the crossing stay in the monitoring, reporting and verification (MRV) record. The check is 880 + 600 = 1,480.",
        ],
        note: "The two port stays and the European leg together account for 280 tonnes. Counting only half of those 280 explains the 140-tonne shortfall.",
      },
      {
        heading: "Which year sets the surrender rate?",
        paragraphs: [
          "Under Article 3gb, the phase-in rate for 2026 is 100% of the verified emissions subject to surrender. Apply it after deciding what counts. In this example the planning figure stays at 880 tCO₂e.",
          "Maritime MRV has covered methane (CH₄) and nitrous oxide (N₂O) since 2024. They enter the maritime ETS calculation alongside CO₂ for 2026 emissions. See the [Commission’s maritime ETS guidance](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en).",
          "For 2026, the usual deadline for verified ship reports and applicable company totals is 31 March 2027. The administering authority can require earlier submission, as early as 28 February. Surrender for those emissions is due by 30 September 2027. Check the [Commission’s reporting calendar](https://climate.ec.europa.eu/areas-action/carbon-markets/eu-emissions-trading-system-eu-ets/monitoring-reporting-and-verification_en) and your authority’s instructions.",
        ],
      },
      {
        heading: "What if a container ship stops at a listed port?",
        paragraphs: [
          "For a container ship, disregard a listed neighbouring container transhipment stop when identifying the voyage endpoints. Keep emissions during the stop in the continuing voyage. The two qualifying endpoints determine the share.",
          "Suppose a container ship sails from Valencia via Tanger Med to Rotterdam. Only Valencia and Rotterdam qualify in this scenario. Both are covered, so the whole voyage counts, including the stop. Using 50% just because the ship stopped in Morocco would undercount this voyage.",
          "The list includes East Port Said and Tanger Med. Regulation (EU) 2026/2562 added Abu Qir and Damietta from 10 December 2026. For the additions, check arrival time. A 9 December arrival followed by departure on the 10th is assessed under the earlier list. See the [Commission’s MRV port examples](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
        ],
      },
      {
        heading: "Does changing an offshore vessel’s crew split the voyage?",
        paragraphs: [
          "Consider a separate fictional 6,500 GT service operation vessel in January 2027. Assume its certification confirms offshore service and the operation is otherwise covered. Between two qualifying calls it stops at a port in the European Economic Area.",
        ],
        bullets: [
          "Its own crew changes. The port counts as a call for this offshore ship. Use the arrival and departure records to separate the legs.",
          "It takes on fuel only. Keep the voyage together and retain the bunker delivery note and readings.",
          "The log gives no purpose. Leave the boundary unresolved. Reconcile the bridge log with the agent’s statement and any crew-change or fuel records before assigning a share.",
        ],
        after: [
          "Check the crew’s role. A technician transfer alone does not establish relief of the ship’s own crew. An offshore worksite is not automatically a port.",
          "MRV extended to qualifying offshore ships of 400 GT and above in 2025. The offshore ETS extension starts with 2027 emissions for qualifying offshore ships of 5,000 GT or more. The usual surrender date for 2027 emissions is 30 September 2028. See the [Commission’s offshore scope guidance](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
        ],
      },
      {
        heading: "What can finance use?",
        paragraphs: [
          "For illustration, one EU allowance corresponds to one tCO₂e. At an assumed €70 per allowance, 880 × €70 gives €61,600. At €80 the figure is €70,400. A €10 change moves this illustration by €8,800.",
          "These are hypothetical prices. To estimate a funding need, reconcile the verified company total, applicable adjustments and available allowances. Keep contractual cost recovery separate. This example provides no market quote, financial advice, accredited verification or determination of a ship’s liability.",
          "To check the fuel quantities behind the emissions, follow the [ship and shore fuel records checklist](/resources/guides/eu-ets-maritime/reporting-checklist).",
          "Before using the figures in a budget, check who must surrender allowances and who may recover costs in the [2027 reporting guide](/resources/guides/eu-ets-maritime).",
        ],
      },
    ],
    related: [["Maritime EU ETS in 2027 for 2026 emissions", "/resources/guides/eu-ets-maritime"]],
  },

  "/resources/guides/eu-ets-maritime/reporting-checklist": {
    eyebrow: "Maritime · Published 30 December 2026",
    title: "Maritime MRV and EU ETS fuel records checklist",
    description: "Trace one day’s fuel use from the bridge and engine-room logs to the shore spreadsheet. Check the units, explain differences and flag missing evidence.",
    owner: "AxiomOrdo Ltd",
    updated: "29 December 2026",
    modified: "2026-12-30",
    scope: "Ship and shore teams · Historical records · Fictional worked example",
    actions: [["Read the reporting guide", "/resources/guides/eu-ets-maritime"], ["Check voyage boundaries", "/resources/guides/eu-ets-maritime/voyage-example"]],
    sections: [
      {
        heading: "Start with a day you have already recorded",
        paragraphs: [
          "Pick a completed 24-hour period and one fuel grade. Ask the bridge, engine room and shore team to point to the records behind the same figure. Can someone reproduce the tonnes entered in the spreadsheet?",
          "This is a suggested spot check. Keep the monitoring method, intervals and reporting boundaries in the ship’s monitoring plan. Compare the clock settings first. Noon to noon on ship’s time can span 23 or 25 hours after a clock change. Split the record at an arrival if the plan calls for separate sea and port figures.",
        ],
      },
      {
        heading: "1. Match the ship, dates and coverage",
        bullets: [
          "Shore team. Check the IMO number, ship type and gross tonnage against dated statutory or class records. Confirm the company responsible on that day. Use the monitoring plan revision in force for that interval. Check for gaps or overlaps at handover.",
          "Bridge. Keep the original log times and UTC offsets. Compare the UTC start and finish with the engine log. Mark berth departures, arrivals, anchoring and any change of activity. Explain the purpose of each stop using the log and agent’s records.",
          "Engine room. List the consumers, meters or tanks behind the total. Check whether the spreadsheet covers the same fuel and equipment, including any applicable auxiliaries and boilers.",
        ],
        note: "Check coverage for the year concerned. Maritime monitoring, reporting and verification (MRV) extended to qualifying offshore ships of 400 GT and above in 2025. The EU Emissions Trading System (ETS) offshore extension starts with 2027 emissions for qualifying offshore ships of 5,000 GT and above. See the [Commission’s ship scope guidance](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-maritime-transport-eu-emissions-trading-system-ets_en).",
      },
      {
        heading: "2. Follow the measurement back to its source",
        paragraphs: [
          "Use the checks that fit the plan. The [Commission’s maritime guidance, sections 4.5 and 6.2 (PDF)](https://climate.ec.europa.eu/document/download/31875b4f-39b9-4cde-a4e2-fbb8f65ee703_en?filename=policy_transport_shipping_gd1_maritime_en.pdf) explains fuel methods and data controls.",
        ],
        bullets: [
          "Delivery notes and stocks. Match the bunker delivery note to the fuel grade, quantity and receipt date. Reconcile opening stock plus deliveries, less fuel removed from the ship and closing stock. An internal tank transfer can change a tank balance without changing the ship total.",
          "Tank readings. Check the sounding or gauge record, tank identity, conversion table and time. Under Method B, check all fuel tanks daily at sea and at each bunkering or de-bunkering.",
          "Flow meters. Match each meter ID to its consumer and check the unit, calibration record and uncertainty. Distinguish a cumulative reading from a flow rate. Investigate resets, return flows and missing intervals before combining readings.",
        ],
      },
      {
        heading: "3. Find the two-tonne spreadsheet error",
        paragraphs: [
          "Use a fictional interval from 12:00 UTC on 3 June to 12:00 UTC on 4 June 2026. One net meter covers all use of the selected grade. There were no deliveries or removals. The recorded density applies at the same temperature as the measured volume.",
        ],
        steps: [
          "Subtract the opening reading from the closing reading. 2,012.5 m³ − 2,000.0 m³ = 12.5 m³.",
          "Convert volume to mass. 12.5 m³ × 840 kg/m³ = 10,500 kg, or 10.5 tonnes of fuel.",
          "Cross-check the stock record. 48.0 tonnes opening − 37.5 tonnes closing = 10.5 tonnes used.",
          "The spreadsheet shows 12.5 tonnes. The volume was copied into a mass column, overstating use by 2.0 tonnes. Preserve the original cell, correct the unit conversion and recheck the totals that use it.",
        ],
        note: "Use the density source and temperature basis applicable to the measurement. Do not multiply a mass reading by density again. The result here is fuel mass. Calculating greenhouse gases needs the applicable method and factors.",
      },
      {
        heading: "4. Separate a copying error from a missing reading",
        paragraphs: [
          "If the source exists, compare the original with the cell, formula range and units. Check for duplicate rows and hidden filters. Record the old value, correction, reason, evidence reference, person and date.",
          "If a reading is missing, mark the affected interval and any dependent total as unresolved. Follow the monitoring plan’s alternative method or data source. For missing emissions data without a listed alternative, use an appropriate conservative estimate under Annex I, Part C of the MRV Regulation. Keep the basis and flag the estimate. Do not silently enter zero.",
          "If you estimate under point 2.1 or temporarily depart from the plan under point 2.2, point 2.3 requires the company to document how it will prevent a repeat and amend the plan under Article 7 without undue delay. See [Commission guidance on data gaps, section 7.4.4 (PDF)](https://climate.ec.europa.eu/document/download/31875b4f-39b9-4cde-a4e2-fbb8f65ee703_en?filename=policy_transport_shipping_gd1_maritime_en.pdf).",
        ],
      },
      {
        heading: "5. Give the next person a traceable record",
        paragraphs: [
          "Use the existing handover record. For example, “Fuel sheet, row 18. Engine log E4 and stock sheet S2 agree at 10.5 tonnes. Original entry 12.5 tonnes. Shore reviewer to check the monthly total before close.” Keep the source date, revision and reviewer’s decision with the entry.",
          "On a change of company, the outgoing company must submit its verified partial emissions report as close as practicable to the change and within three months. Submit in THETIS-MRV before releasing the ship from the outgoing fleet. Check the [Commission’s change-of-company instructions](https://climate.ec.europa.eu/areas-action/transport-decarbonisation/reducing-emissions-shipping-sector/faq-monitoring-reporting-and-verification-maritime-transport-emissions_en).",
          "Keep the internal check, independent accredited verification, reporting receipt and Union Registry surrender confirmation separate. The [reporting guide](/resources/guides/eu-ets-maritime) explains the dates. Use the [voyage example](/resources/guides/eu-ets-maritime/voyage-example) if a stop changes the boundary.",
        ],
        note: "Next step. Choose one closed interval and ask a colleague to reproduce the fuel total in your own records. Keep vessel data in your authorised workspace. This exercise is for historical records only. It does not process live data, file reports, certify figures or establish compliance.",
      },
    ],
    related: [["Maritime EU ETS reporting guide", "/resources/guides/eu-ets-maritime"], ["Worked voyage example", "/resources/guides/eu-ets-maritime/voyage-example"]],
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
