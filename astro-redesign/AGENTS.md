# Instructions for Codex

Work autonomously on this project until the hero is genuinely finished.

Read `CODEX_HANDOFF.md` before editing anything. The approved references are authoritative. Do not reinterpret the design.

Priority order:
1. runnable build
2. desktop visual parity
3. physical motion correctness
4. responsive composition
5. performance/SEO/accessibility

Do not add lower homepage sections until the hero passes parity QA.
Do not replace the art direction with generic SaaS styling.
Do not stop at a first approximation: render, capture, compare, tune, repeat.

## Permanent search release rules

Keep the approved art/copy/interaction contract. Every public page must use BaseLayout/MarketingLayout and have unique factual title/description, a real social image and substantive initial HTML. Central page identity and intentional exclusions belong in src/config/seo.mjs; declare noindex there (not just a layout prop) so sitemap and quality gates agree. New static Astro routes enter the sitemap automatically. Redirect/private routes do not belong in it. Do not invent prices, ratings, reviews, customer results, authors, sameAs profiles or update dates.

`npm run build` includes generated headers and SEO gates; `npm run test:search` exercises policy/workflow safeguards. Preview/local builds deliberately use noindex and an empty sitemap. Indexing requires PUBLIC_SEARCH_INDEXABLE=true and PUBLIC_DEPLOY_URL=https://ordersounds.com with no contradictory deployment environment. Before production publish verify actual main-domain responses; never deploy an indexable artifact to an unprotected preview alias. Preserve wildcard crawler/training preferences; bot user agents are not authentication. IndexNow defaults to dry-run, requires matching production content and a hosted verification key before explicit submission. See docs/seo/implementation-report.md and publishing.md.

## Standing homepage baseline

Before any subsequent homepage copy, layout or interaction change, read `docs/DESK_PRODUCT_AND_HOMEPAGE_BASELINE.md`. This captures the user's accumulated requirements and source research. New feedback adds to it unless the user explicitly changes a decision. A filming example sets the specificity standard; it must not narrow Desk's proposition or replace three distinct management demonstrations. Preserve approved opening work, represent both software Manager and human services through Desk, show useful work before explanation, and enforce the visible-copy budgets. Record what a change preserves and replaces before implementation. Dated pass reports are history, not replacement briefs.
