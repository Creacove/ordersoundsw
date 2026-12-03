# Marketing page template and migration contract

Production is live on the existing ordersounds Netlify project. Its published deploy is locked because the Git integration still points to the previous website. See [release and rollback instructions](PRODUCTION_MIGRATION_2026-12-02.md) before publishing. Stage and verify a new draft, then explicitly publish/lock that deploy; do not unlock the obsolete integration.

## Secondary-page implementation, 2 December 2026

The approved remaining-page brief is now implemented in Astro. Navigation/footer use local /product/, /services/, /pricing/, /about/, /contact/, /creators/ and /for-teams/ destinations, plus external Campaigns/Desk access. The three policy routes are local. /how-it-works/ permanently redirects to /product/#how-it-works. The migration inventory below describes the previous main-domain site; it no longer determines preview navigation. See docs/2026-12-02-secondary-pages-release.md for verification and outstanding billing-policy facts.

MarketingLayout provides a shared header/footer and disables hero preloading. All normal pages use their actual path for canonical/schema and a page-specific1200×630share card. No client-side router is enabled. Keep existing homepage examples and hero animation lifecycle unchanged.

## Brand and composition

One bright warm-ivory world, ink typography, restrained purple optical accents. The opening's rings derive from the record; the broad soft bands continue the paper/iridescent material. Keep readable copy clear of strong accents. Backgrounds meet at #f2ebe2 before dissolving to the editorial #f8f5ee. Do not add a new background motif to every page or section.

Inter Variable is the established typeface. Shared surfaces/tokens live in homepage.css; page-specific editorial layouts stay in their own styles. Preserve the stepped artist photograph, physical paper treatments and quiet single-gesture entrances. Use shared CTA sizing and accessible native controls. No fake performance figures, reviews or client claims.

## Shared site identity

`src/config/site.ts` is the URL/title/description and migration-route source. `BaseLayout.astro` accepts title,description,canonicalPath,noindex. Every new page must provide its own title/description and inherit its real path. Canonical and schema URLs exclude query strings and fragments.

Campaigns by OrderSounds is a first-class external offer: use site.campaignArtistsUrl for artists buying a campaign, and site.campaignCreatorsUrl for creators applying to participate. Maintain its main-navigation link, dedicated homepage offer and footer access. Campaign purchases are separate from Desk subscriptions/ongoing management. Preserve the existing marketplace route separately. Do not list a fictional local /campaigns/ page in the sitemap or imply an account/backend integration that has not been verified.

- PUBLIC_SITE_URL: https://ordersounds.com/ is the primary site identity.
- PUBLIC_ASSET_URL: currently https://ordersounds-hero-preview.netlify.app/ because the redesigned assets are hosted here until migration. Change to the main domain when its deployment serves these files.
- PUBLIC_DESK_URL: https://desk.ordersounds.com/.

SEO on the preview cannot replace the old homepage in main-domain search results. The existing domain must serve this build for the new copy and design to be indexed there. Indexing and ranking are not guaranteed by metadata. No Search Console submission/ownership claim is made.

## Existing routes to replace in the next phase

All checked1 December2026 returned HTTP200 with distinct expected page titles:

| Route | Role | Homepage treatment |
| --- | --- | --- |
| /product/ | Software product | Footer destination |
| /how-it-works/ | Product workflow | Main navigation and footer |
| /for-teams/ | Existing managers and teams | Footer destination |
| /pricing/ | Desk software plan | Labelled Desk pricing, separate from human services |
| /about/ | Company | Footer |
| /contact/ | Inquiry routes | Managed-service CTA and footer; use existing contact page until replacement |
| /creators/ | Creator programme | Footer |
| /privacy/,/terms/,/refund-policy/ | Legal/billing | Footer |

The homepage also has useful local routes: Desk in action ->#the-work; Our team ->#what-desk-does; questions ->#questions. Keep existing main-domain destinations until replacements are live. The sitemap includes this verified main-domain route set; do not include preview hashes or invented pages.

## Search and sharing

Server-render title, description, canonical, robots, Organization/WebSite/WebPage JSON-LD, OpenGraph and Twitter fields. The social image is1200×630, rendered from the real homepage artwork and type; no fake UI screenshot. Avoid invented organization addresses, ratings, prices and social profiles. No hreflang until there are actual translated pages with reciprocal URLs. Keep sitemap and robots consistent with the canonical site origin.

## Demo motion contract

Automatic12/14/14-second release/creative/introduction preview only while at least35% of the sample is visible. Pause/play always available except reduced-motion static mode. Pointer hover suspends; manual interaction and focus stop the tour; only explicit play resumes. Leaving viewport or backgrounding restarts a fresh reading interval on return. No automatic task/approval decisions, no focus movement, no live announcements for automatic tab changes. Shared window height is reserved before the tour. Before any Astro client navigation is added, provide an init/dispose lifecycle for all current page animation modules.

## Release checks for every new page

Viewport320–1536, keyboard access/focus, reduced motion/no-JS, real destinations, correct per-page canonical/schema, complete image dimensions/alt and no horizontal overflow. Check both intermediate and final animated states. Run npm run build and inspect the actual deployed result. Browser emulation is not physical Safari or user-comprehension testing.


## Search infrastructure update, 2 December 2026

The current search contract supersedes the earlier indexable-preview/manual-sitemap behavior above. `src/config/seo.mjs` owns page identity and exclusions; `src/config/search.mjs` enforces the canonical production identity and explicit indexing opt-in. Static routes are discovered automatically. Normal local/preview builds emit noindex HTML/headers and an empty sitemap. Public HTML remains crawlable so engines can see noindex. Production opt-in and migration checks are described in `docs/seo/publishing.md`; build-time gates run automatically. No training-bot preferences were changed. Optional measurement has no configured collector and is disabled by default.

The approved opening artwork now has quality-92 responsive WebP delivery variants under `public/responsive/`, derived with `npm run assets:optimize`. Original files remain visual authority. HTML dimensions reserve the hero image shapes. Camera, lights, geometry, shader, turn duration and scroll choreography are unchanged; semantic face visibility only updates at the existing state boundary instead of rewriting identical accessibility attributes every frame.


## Manager excerpt and navigation revision, 2 December 2026

Current user direction supersedes the older12/14/14second demonstration contract: the tour now uses6/7/7seconds. A selected conversation owns a closed attachment initially; after2seconds its work appears from that attachment in a300ms transform/opacity transition. Desktop starts with a full-width conversation and a zero-width work track. On reveal, a bounded300ms grid transition narrows the conversation and opens the work beside it. Mobile stays one column: the work grows beneath its attachment inside a compact scrolling app viewport; there is no reserved empty work area. The outer window height stays constant so later website sections do not move. Keyboard and reduced-motion use expose work immediately. Any actual use pauses rotation; automatic changes never approve, assign, move focus or announce. Offscreen/backgrounding cancels pending presentation. Reset and text Play/Pause controls are gone; one discreet icon remains so automatic changes can be paused accessibly. Product examples and real-action boundaries are preserved.

Both headers now use PrimaryNavigation. The mobile menu is a native dialog with an ivory directory, three principal routes, supporting links and direct Desk access; desktop retains direct destinations. Keyboard, Escape, focus return, short-screen scrolling, breakpoint changes and reduced motion are release gates.


## Production consistency update, 2 December 2026

The latest user instruction supersedes the fixed mobile app viewport only. Mobile work grows beneath its attachment in normal page flow, with no inner scrollbar. Desktop keeps the full-width conversation and split reveal. Automatic preview visibility follows the stable scenario index and stops when readers scroll into the work. Task navigation restores local context/focus. Shared website identity belongs to Brand.astro; header, menu and footer must retain identical mark/wordmark proportions. Product excerpts and physical sleeve printing remain distinct, intentional contexts. See docs/2026-12-02-consistency-and-buyer-review.md for measured evidence and the current competitor review.
