# SEO and AI visibility measurement

Plan checked against official sources on **2 December 2026**. No Search Console, Bing, referral, conversion or citation baseline was obtained for this work. **Unknown is not zero.** This document proposes a process; it does not certify account setup, deployment, traffic, purchases or search inclusion. No new analytics script, tag manager, cookie or tracking endpoint is deployed by this documentation.

## Account setup and first capture

The domain owner should inspect existing properties and permissions before creating duplicates. Use named accounts and minimum required access; never commit verification tokens or credentials to public documentation.

1. In Google Search Console, verify an `ordersounds.com` Domain property through the DNS record provided by Google. Add URL-prefix properties for focused production reporting when useful. The Domain property covers protocols and subdomains, so distinguish marketing pages from Desk and Campaigns when filtering. [Google property setup](https://support.google.com/webmasters/answer/34592?hl=en), [verification methods](https://support.google.com/webmasters/answer/9008080?hl=en).
2. Verify the actual production origin, redirects and canonical host. Inspect `/`, `/product/`, `/services/` and other intended public routes using URL Inspection. Check fetched content, indexing eligibility and Google-selected canonical. Submit the deployed `/sitemap.xml`; record acceptance and errors. A submission is a discovery signal, not proof of indexing.
3. Inspect Search Console Settings → Search generative AI, including parent inheritance. Record the existing value; do not change participation or training preferences without the domain owner's decision. [Google's current control documentation](https://support.google.com/webmasters/answer/16908024?hl=en).
4. Add the same intended production site to Bing Webmaster Tools by manual verification or by importing an already verified Search Console site. Import requires granting Bing access to Search Console; inspect that permission before choosing it. Verify the submitted sitemap and inspect target URLs, crawl failures, canonical selection and robots access. [Bing add and verify](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b).
5. Capture a dated account inventory: owner, property scope, verification method (no secret value), sitemap status, release version, first available reporting date and unavailable reports. Account work remains pending until an owner or authorized operator actually performs and records it.

Keep preview domains out of production comparisons. Validate production headers and host configuration separately from the local build. Do not assume that the configured `https://ordersounds.com/` origin means the redesign is deployed there.

## First-party reports available now

### Google

The current dedicated **Generative AI performance report (Search)** includes AI Overviews and AI Mode clicks, impressions and CTR. Google says worldwide rollout occurred on 31 August 2026. It may be absent when impressions are insufficient. Documented dimensions are pages, countries, dates and devices; dates use Pacific Time. It excludes Search Labs experiments, Gemini and other non-Search products. This data also belongs to overall Web Search performance, so do not add the two totals. Exported unavailable markers can become zero: retain the original report status. Do not assume a prompt-level or per-assistant query report. [Current report documentation](https://support.google.com/webmasters/answer/16984139).

Export overall Search performance separately for page, query, country and device analysis. Use it for branded/non-branded discovery trends, not as an invented transcript of what people asked an AI assistant. Retain raw exports and note date boundaries, privacy omissions and aggregation differences.

### Bing and Copilot

AI Performance provides citations, cited pages and sampled grounding queries across supported surfaces. Citations are not visits or conversions, and grounding phrases are not necessarily a person's original prompt. Keep the period, property and surface scope beside exports. [February 2026 launch and definitions](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/).

Microsoft's June update added Intents, Topics, Citation Share and Compare in preview; report those only when actually present and with the UI's definitions and scope. They are not a universal share of all assistant answers. [June update](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/). October's Topics Portfolio beta appears only with sufficient site data and uses AI classification and approximate ecosystem measures; use it directionally, not as a precise demand ledger. [Topics Portfolio beta](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/).

Check ordinary Bing search clicks and indexing health alongside this report. Do not label supported partner integrations as a complete ChatGPT, Claude or Perplexity dashboard. Absence of an available report does not prove absence from AI answers.

## Repeatable manual citation panel

Use P01–P36 from `ai-visibility-strategy.md`. This is a controlled observation panel of prospective questions, not a representative market sample or search-volume estimate.

1. Before the first production release, run the panel where access is available. If that opportunity has passed, label the first observed run with its real date as the starting observation; never backfill a pre-launch baseline.
2. Use separately identified surfaces: ordinary Google Search with AI Overview status, Google AI Mode, Bing/Copilot, ChatGPT with web search, Claude with web search, and Perplexity. Record unavailable surfaces as unavailable. Do not substitute an API or a different model and present it as the same consumer experience.
3. Run each prompt in a fresh session without prior conversation or saved personalization where possible. Record remaining account state, country, language, device, timestamp/time zone, product/mode/model label and whether web retrieval actually occurred. Use Nigeria/English as the initial target context when accessible; record actual observed context and avoid pretending a location was controlled.
4. Keep the exact prompts and order stable within a cycle. Perform three independent observations per prompt per available surface over the same seven-day window to expose variability. For Google, explicitly record whether an Overview appeared; ordinary results without one are a valid observation. Never repeatedly regenerate until the brand appears. If budget requires a smaller panel, predeclare the IDs and report the reduced scope.
5. Save a dated screenshot or permitted export, exact linked URLs, a short relevant excerpt and claim assessment. Separate a brand mention without a link, linked citation to an OrderSounds URL, correct offer description, misleading attribution and competitor citations. Record the actual URL even when it later redirects; store normalized domain/path for aggregation separately.
6. Repeat monthly and after material content changes once crawl/index status has been checked. Compare equal prompt sets, repeat counts and surface contexts. Keep versioned prompt panels; evaluate newly added questions separately before merging their results.

Suggested CSV fields:

```text
run_id,prompt_panel_version,prompt_id,observed_at_utc,country,language,device,surface,mode,model_label,account_context,repeat_id,retrieval_status,ai_answer_present,brand_mentioned,ordersounds_linked,cited_url,description_accuracy,error_type,evidence_path,reviewer,notes
```

Use `not_observed`, `unavailable` and `not_applicable` explicitly. Do not put missing observations into a zero denominator. For each surface report **linked citation rate = observations linking an OrderSounds page / valid completed observations**, with counts and exact denominator. Separately report **AI answer trigger rate** for Google and **conditional citation rate** among observed AI answers. Distinguish official owned URLs, Campaigns and unrelated similarly named brands. Track correct product description and materially wrong promises as separate quality measures. State that these are sample rates with variable answers, not rank, market share or a causal lift estimate.

## Privacy-conscious funnel proposal

Start with aggregate GSC/Bing reports, the manual panel and existing lawful operational records. If suitable server/CDN logs already exist, an authorized operator can aggregate day, public path, status and verified crawler category; document source coverage, access and retention first. A bot hit proves a fetch request, not indexing, a citation, human demand or a sale. Avoid retaining full IPs or URL query strings for this analysis. Do not export artist names, unreleased song data, email addresses, private package tokens or conversation contents.

An inert integration adapter is implemented in `src/config/measurement.mjs` and `src/scripts/search-measurement.ts`. It is disabled by default. Set `PUBLIC_ANALYTICS_EVENTS=true` only when connecting an approved analytics sink. The browser then dispatches `ordersounds:marketing-intent` on `document`; it does not send network requests, set cookies, store sessions or read forms. Its detail contains only the allowlisted event name, indexable canonical source pathname and a coarse referral category. The consumer must apply its own collection/consent policy before forwarding an event. Noindex/404/preview pages do not emit events, and the canonical path avoids leaking an arbitrary missing URL. No sink is configured in this release; therefore intent counts and conversions remain unmeasured.

Implemented event vocabulary:

| Event | Purpose | Allowed dimensions |
|---|---|---|
| `desk_outbound` | Interest in software route | public source path, CTA identifier |
| `services_contact_intent` | Interest in agreed human delivery | public source path, CTA identifier |
| `campaign_artists_outbound` | Interest in buying creator posts | public source path, CTA identifier |
| `campaign_creators_outbound` | Interest in creator participation | public source path, CTA identifier |

These are outbound intentions, **not registrations, qualified leads or purchases**. Completed actions require confirmed destination-side instrumentation and agreed definitions. Keep software, service enquiries, campaign buyers and creators distinct. Propose short aggregate retention, restricted access and origin-only referral categories. Avoid fingerprinting, identity stitching, session replay and advertising identifiers. Review applicable privacy requirements and publish truthful notices before deploying any collection; a future implementation must specify consent behavior where required. This task does not add tracking to Desk or Campaigns.

Attribution is incomplete: browsers and apps may omit referrers, assistants may answer without a click, and a person may return directly later. A `chatgpt.com` or other assistant referrer is observable referral traffic, not proof that a particular prompt or citation caused a conversion. Campaign parameters may be dropped and can contain sensitive values; whitelist only approved non-personal campaign fields. Cross-subdomain routes and external checkout need separate validation. Do not transfer identities or purchase data between sites just to fill the reporting gap.

## Weekly review and monthly decision record

Maintain a private evidence store outside the public repository for exports and screenshots that contain account details. Keep only redacted summaries in repository reports.

| Measure | First baseline | Cadence | Interpretation |
|---|---|---|---|
| Intended URLs indexed and canonical correctness | Not collected | Weekly after launch | Diagnose access/discovery errors |
| Google overall and generative AI clicks/impressions/CTR | Not collected | Weekly; compare complete equal periods | Separate report scopes; never double-count |
| Bing search and supported AI citations/pages | Not collected | Weekly | Different metrics; retain definitions |
| Fixed panel linked citations and description accuracy | Not collected | Monthly | Observed sample only |
| Validated outbound intents/completed outcomes | Not instrumented or verified | After approved setup | Never infer purchases from CTA clicks |
| Core Web Vitals field data | Not collected | Monthly when available | Real-user page experience, not a ranking guarantee |

For performance, use PageSpeed Insights/CrUX or Search Console when sufficient field data exists. Target p75 LCP ≤2.5 seconds, INP ≤200 milliseconds and CLS ≤0.1, separated by device; distinguish field results from Lighthouse lab checks. Lack of CrUX data is not a passing result. [web.dev Web Vitals](https://web.dev/articles/vitals).

At each review record the actual period, source coverage, deployments, content changes, missing data and next correction. Compare 28 complete days with the previous 28 once available; inspect seasonality and release/campaign changes. Prioritize fixing misleading product descriptions and missing buyer answers. Traffic changes alone do not establish that an SEO edit caused them. A completed report should include observations and limitations, never manufactured before/after numbers.
