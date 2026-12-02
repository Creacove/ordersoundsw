# Search and AI discovery audit

Inspected 2 December 2026. Scope: `astro-redesign/` only. Business evidence: the standing Desk baseline, real product implementation reviewed in the prior phase, meeting transcript, existing public marketing content and Campaigns inspection. Current competitor observations and query hypotheses are in keyword-map.md. No keyword volume/ranking subscription or search-account export was available.

## Baseline and decisions

| Finding | Response / remaining boundary |
|---|---|
| Astro already emits substantive public HTML | Preserve static rendering; no stack migration or client router |
| Netlify preview allowed indexing with production canonicals | Explicit deployment policy; preview noindex meta and headers, crawlable robots and empty preview sitemap |
| Metadata scattered across page props; generic graph only | Shared identity registry; factual product, service, About and Contact entities with stable IDs |
| Sitemap manually duplicated route list | Discover actual static Astro pages; central noindex exclusions; compare generated sitemap with HTML in postbuild gate |
| No persistent search tests | Tests, generated-HTML gate, deployed HTTP audit and negative mutation checks |
| Primary domain still serves former site | Confirmed HTTP200 old homepage; `/services/` is404 there. Preview deployment is not a domain migration |
| Initial homepage artwork payload excessive | 14 original images total7,931,092bytes; high-quality responsive variants total1,319,906bytes at1024px. Originals retained |
| Repeated accessibility DOM writes during every turn frame | Update semantic face/title states only when the boundary changes; same timing/camera/materials |
| No existing marketing analytics collector found | Disabled, no-network intent adapter; account/reporting setup and36-prompt panel, with unknown baselines |
| IndexNow absent | Production-only optional key generation, local digest delta, dry-run, deployed-content verification and explicit notification |
| Limited independently verified business evidence | No invented customer case studies, prices, reviews, profiles, address, geographical service coverage or promised outcomes |

## Crawl and indexing policy

Canonical origin remains `https://ordersounds.com`. Query strings/fragments are excluded; page paths use trailing slashes. Indexable production requires `PUBLIC_SEARCH_INDEXABLE=true` and canonical `PUBLIC_DEPLOY_URL` with no contradictory preview indicators. Preview pages remain crawlable to expose noindex; robots is not security. Existing wildcard bot/training preference is preserved. Do not deploy production artifacts to an unprotected alternate hostname; redirect aliases before main-domain launch.

There are11normal public routes plus a real404 artifact. The legacy `/how-it-works/`301 targets `/product/#how-it-works`. Authenticated Desk/Campaigns/marketplace are separate applications and were not modified. Private routes require their own actual access controls.

No llms.txt: Google explicitly does not require special AI files; maintaining duplicated marketing prose has no demonstrated benefit here. No hreflang without translated pages. No BreadcrumbList without visible breadcrumb navigation. No FAQ rich-result claim for this commercial site. No invented free offer/review to qualify for software rich results: WebApplication is descriptive entity markup and does not meet Google's price/review requirements for that rich-result feature.

## Verification and performance

See implementation-report.md for executed commands/results and external release requirements. Raw HTML, JavaScript-disabled rendering, generated files, schema validator and browser audits were checked. Lab performance is below the requested95target, even after material transfer savings; retain this as an open issue. No field Core Web Vitals data was obtained. Browser emulation is not physical-device Safari certification or proof of indexing/citation.
