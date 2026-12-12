# Measuring Signal traffic

Compare equal 28-day periods in Search Console by canonical URL and query. Record impressions, clicks, click-through rate and position for the homepage, Signal, the checker and the three guides. Separate branded queries. Look at the same device and country before changing a title.

On the homepage, English Signal landing page and checker introduction, optional Clarity events start after consent. URLs with query strings are excluded. A source event describes the referring page at each page load. Internal navigation can therefore produce multiple events per visit. Direct or unknown includes missing referrers.

| Event | Meaning |
| --- | --- |
| signal_source_google, signal_source_bing, signal_source_linkedin, signal_source_other, signal_source_internal, signal_source_direct_or_unknown | Broad referral group |
| signal_cost_guide_open, signal_search_guide_open, signal_leads_guide_open | Guide link clicked |
| signal_landing_open, signal_checker_open, signal_prices_open, signal_sample_open | Corresponding public link clicked |
| signal_free_check_open | Portal link clicked before sign-in |
| signal_quote_open | Quote email link clicked. Check the inbox separately for enquiries received. |

Run [the aggregate query](../scripts/signal-funnel.sql) against the production Signal database with a read-only role and a UTC session. It groups 50-page check records by creation day. Revisit older cohorts to capture delayed grades and payments. Multiple customers can share a scan. A checkout means a stored live automated report session. A payment means a recorded payment timestamp, including any later refunds. Quotes and manual sales are outside this count.

The query runs on demand. It returns no customer details. Public clicks are consent-limited and cannot be joined to individual checks. Compare trends separately and avoid attributing a purchase to a referral source.
