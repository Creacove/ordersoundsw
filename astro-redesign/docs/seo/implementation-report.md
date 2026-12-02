# Search infrastructure implementation report

Date: 2 December 2026. Scope: `astro-redesign/` on `codex/homepage-completion`. Production activation is complete: see [primary-domain release](../PRODUCTION_MIGRATION_2026-12-02.md). Performance and external account work remain; rankings, indexing and citations are not claimed.

## Implemented

- Central page titles/descriptions, canonical identity, social previews and indexing policy: `src/config/{search,seo}.mjs`, `site.ts`, BaseLayout and page callers. Accurate software, human delivery, company/founder and contact graph relationships; safe JSON-LD serialization. About introduction now states the business plainly in visible content.
- Actual route discovery in `src/config/routes.ts`; production sitemap excludes404/noindex and legacy redirect; preview sitemap empty. No artificial lastmod. Crawlable robots preserves existing wildcard preferences, with production sitemap reference only.
- `scripts/search-artifacts.mjs` emits Netlify noindex headers for preview, noindex404/build manifest, immutable hashed bundles and revalidation for fixed-name resources. No SPA catch-all or security weakening.
- Optional Google/Bing verification meta tags. Guarded IndexNow key/digest/submission workflow; default dry-run and no automatic submissions from ordinary builds. See publishing.md for exact settings.
- `scripts/seo-audit.mjs` runs in `npm run build`: initial HTML, one H1, metadata uniqueness, canonicals, indexing policy, local links/anchors/resources/srcsets, social assets, JSON parsing/entity identities, sitemap coverage, orphan paths, crawler restrictions and reviewed bundle ceiling. `scripts/seo-http.mjs` verifies real responses, redirects and crawler-string accessibility.
-20automated tests for search policy, JSON-LD, intent privacy and IndexNow safeguards. Package scripts expose build/test/audit/HTTP/publish commands. AGENTS.md and the existing template document now carry the release contract.
-42responsive WebP variants for14approved opening images. Same composition/alpha, quality92; original images retained. `scripts/optimize-artwork.mjs` uses lockfile-resolved existing-stack Sharp as a direct development dependency so regeneration is reproducible. Hero HTML dimensions added; semantic visibility is updated only on state changes, preserving camera/light/shader/turn choreography.
- Disabled analytics adapter categorizes only approved actions and coarse referrers; no network collector, cookie, identity stitching or form/query values. Noindex pages emit nothing. Actual conversion attribution requires destination-side setup.
- Five official competitor offers analyzed; intent map, content/authority roadmap,36conversational prompts and a repeatable measurement protocol. No thin new routes, invented customer results or SEO text blocks.

## Executed verification

| Check | Actual result |
|---|---|
| `npm run test:search` |20passed,0failed |
| Production fixture `PUBLIC_SEARCH_INDEXABLE=true PUBLIC_DEPLOY_URL=https://ordersounds.com npm run build` |12HTML pages,11sitemap URLs;0SEO failures |
| Default preview `npm run build` |12HTML pages,0sitemap URLs;0SEO failures; noindex enabled |
| Deliberate generated-output mutations | Missing title, wrong canonical, broken link and accidental production noindex each returned exit1; original output restored, clean gate passed |
| `git diff --check`, `node --check` selected config/audit scripts |Passed |
| Local HTTP audit |11normal routes200, unknown404; sitemap/robots match; five named bot-user-agent strings200. These requests do not certify verified provider crawls |
| JavaScript disabled,390×844 |Homepage/product/services/contact substantive main text and navigation present;0horizontal overflow |
| axe WCAG2A/AA,2.1AA at390×844,reduced motion |Home/product/services/about/contact:0violations;0page exceptions or failed resources observed |
| Schema.org validator submitted product/services/About graph HTML |0errors,0warnings on each; not a Google software rich-result eligibility claim |
| Original/optimized image comparison at1536×864 |Both screenshots decoded images at same reduced-motion section2 state; mean RGB absolute difference≈0.21/255 across full screenshot, visual composition preserved |
| Production IndexNow dry-run |11added/changed,0removed;0network requests/state writes |
| Preview IndexNow dry-run |Safely skipped;0requests/state writes |

No separate lint/typecheck scripts existed. Astro generated types/build and Node syntax/tests were run; do not describe that as a full TypeScript or repository-wide lint certification. HTTP redirect/header behavior on Netlify is recorded below after deployment.

### Lighthouse mobile laboratory runs

Chrome158, default Lighthouse mobile simulation against local built server. All runs warned this host's CPU was slower than expected. Single runs are noisy and do not establish causal lift or field p75. Reports/screenshots are local review artifacts in `C:/Users/USER/Documents/ChatGPT/website/homepage-review/`.

| Page/run | Performance | Accessibility | SEO | LCP | TBT | CLS | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage baseline |36|100|100|49.3s|16,250ms|0|8,723KiB|
| Homepage after image delivery |38|100|100|9.1s|5,310ms|0|2,267KiB|
| Homepage final semantic-write optimization |40|100|100|8.3s|5,140ms|0|2,267KiB|
| Product |85|100|100|0.9s|600ms|0|See raw report|

SEO100was measured on a production fixture, not the intentionally nonindexable preview. **Performance95is not achieved.** The homepage retains a911KBraw/248KBgzip WebGL bundle and substantial React/Three initialization cost under throttling. Do not remove the approved interaction merely to inflate a score. Next performance work needs calibrated lab tracing and physical mobile testing; field LCP≤2.5s,INP≤200ms,CLS≤0.1remain unverified. The bundle gate catches major growth but is not a field-CWV gate.

## External activation / missing evidence

1. The redesign is not yet served at the primary domain. Raw requests confirmed the former homepage title there and404for`/services/`. Deploy the tested production artifact through the actual primary-domain hosting workflow, preserve redirects and redirect alternate hosts. No DNS or domain ownership change was performed.
2. In the production build only set`PUBLIC_SEARCH_INDEXABLE=true`,`PUBLIC_DEPLOY_URL=https://ordersounds.com`; use main-domain assets there. Preview builds keep defaults. Inspect actual HTML/headers/robots/sitemap and run`npm run seo:http -- https://ordersounds.com/` before search submission.
3. Verify existing Search Console/Bing properties using owner access. Optional public verification token variables are supported; DNS Domain-property verification remains in the owner's account. Submit the canonical sitemap after migration. Check current Google Search generative AI inclusion settings and available dedicated AI reports without assuming account availability.
4. Configure a real production`INDEXNOW_KEY`,deploy its verification file,retain ignored state across publishing jobs,then run the explicit guarded notification. No key or actual IndexNow notification was created here. HTML-rewriting hosts must pass the exact deployed-digest safety check.
5. Choose/approve an analytics collector, notices and collection policy before enabling the adapter. Software registrations, campaign orders and qualified inquiries need destination-side events; a CTA click is not a sale. No real search/referral/conversion/citation baseline or CrUX data was available.
6. Business owner input still needed: approved legal/business identity and profiles, practitioner bios, geographical availability, current verified billing terms/provider accuracy, explicit human-service scope and permission-cleared customer evidence. Existing published policy copy was preserved; this work does not certify its legal sufficiency.

## Growth priorities

See content-roadmap.md for30/60/90-day actions: first finish canonical launch, ownership/reporting and evidence; then publish one practitioner-authored useful resource only where user questions justify it; then permission-cleared case work and relevant earned references. Do not manufacture a content library to fill keyword categories. Campaign purchases remain on their owning site; no local duplicate purchase page.

## Official sources used

Research and account-reporting sources are linked with their supporting claims in ai-visibility-strategy.md,measurement.md,publishing.md and keyword-map.md. Engineering references checked:

- [Google AI features](https://developers.google.com/search/docs/appearance/ai-features),[generative AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide),[JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics),[robots metadata](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).
- [OpenAI crawler purposes and independent controls](https://developers.openai.com/api/docs/bots).
- [Schema.org SoftwareApplication](https://schema.org/SoftwareApplication),[Service](https://schema.org/Service),[AboutPage](https://schema.org/AboutPage),[Google software rich-result requirements](https://developers.google.com/search/docs/appearance/structured-data/software-app).
- [IndexNow protocol](https://www.indexnow.org/documentation),[Web Vitals](https://web.dev/articles/vitals),[Lighthouse](https://developer.chrome.com/docs/lighthouse/overview),[Netlify headers](https://docs.netlify.com/manage/routing/headers/).

## Preview release verification

Netlify deploy `6b0fae5fc431d17e729057fc` reached `ready` at the approved preview URL. `npm run seo:http -- https://ordersounds-hero-preview.netlify.app/` returned zero failures: all 11 normal routes returned HTTP 200 with current titles, matching canonical identity and `X-Robots-Tag: noindex, follow`; robots/sitemap matched the preview build; unknown URL returned 404 with noindex; legacy URL permanently redirected directly; `/product` normalized to `/product/`; HTTP permanently redirected to HTTPS. Five crawler-string requests returned 200 (not proof of genuine provider requests).

A deployed 390�844 reduced-motion browser check found no page exceptions, failed resources or horizontal overflow. All seven section2 responsive artworks decoded successfully from 640px variants. The optimized artwork was visually inspected against the original at the same 1536�864 section2 state. The preview remains intentionally nonindexable; no search account, key submission, main-domain migration or growth result is asserted.
