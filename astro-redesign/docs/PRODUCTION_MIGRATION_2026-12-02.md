# Primary-domain release: 2 December 2026

Historical migration record. The newer production consistency release and its current rollback ID are recorded in [the consistency review](2026-12-02-consistency-and-buyer-review.md#final-verification-and-release-3-december-2026).

The Astro redesign is published at https://ordersounds.com. DNS, email and application hosting were not changed.

## Release and rollback

- Netlify project: `ordersounds`, site ID `be585374-8125-4d47-819e-059094686d64`.
- Published release: `6b0fb9f01a84183cfdb16a13`, published at `2026-12-02T06:27:35.458Z`.
- Previous published release: `6a6ca788d6f5c500085fdb56`. Retained on the same project for atomic rollback.
- The new release is **locked**. The project's Git connection still points to `Creacove/seamless-landing-copier`. It must not automatically replace this release. This is an intentional manual publishing arrangement, not a new CI pipeline.
- Rollback: send an authenticated `POST https://api.netlify.com/api/v1/deploys/6a6ca788d6f5c500085fdb56/lock`. Netlify's lock operation publishes the selected deploy and prevents automatic replacement. Verify the published deploy ID and public responses immediately. Never store access tokens in source or reports.
- Next release: build and verify a new draft on this same project, then explicitly publish/lock that tested deploy. Keep production locked during staging. Reconnecting Git builds requires the Astro base/publish directories, production environment and publishing gates before unlocking.

Production build flags: `PUBLIC_SEARCH_INDEXABLE=true`, `PUBLIC_DEPLOY_URL=https://ordersounds.com`, `PUBLIC_ASSET_URL=https://ordersounds.com/`. Never use that indexable artifact on the separate preview project.

## Compatibility

Existing main navigation and policy routes are represented. `/how-it-works` redirects to `/product/#how-it-works`; `/desk` and `/trustco` to `/product/`; `/publishers` to `/for-teams/`. Both slash forms are covered. The default `ordersounds.netlify.app` hostname redirects to the canonical domain; Netlify redirects www to the apex.

The deploy manifest retains 61 old static assets/media alongside the new artifact, supporting cached old HTML. Old review HTML and stale `llms.txt`, `llms-full.txt` and `site-index.json` were not republished. Those obsolete helper URLs use the normal 404 rather than advertising stale offers. Retained assets are deployment compatibility files, not additions to source. Review removal after at least 30 days and after checking traffic.

The preview remains at https://ordersounds-hero-preview.netlify.app with noindex. Desk, Campaigns and beats hosting remain separate and unchanged.

## Executed verification

- `npm run test:search`: 20 passed, zero failed.
- Production `npm run build`: 12 HTML pages, 11 sitemap URLs, zero SEO failures.
- Draft: all 11 public pages returned 200 with matching titles/canonicals. Netlify supplied noindex on the draft permalink. All 175 asset/auxiliary URLs returned 200. The old deploy stayed published until the explicit switch.
- Candidate desktop 1536x864 and mobile 390x844: no script exceptions, failed HTTP resources or horizontal overflow. Production asset-origin requests were routed to the candidate for staging, then checked without interception on the live domain.
- Live `npm run seo:http -- https://ordersounds.com/`: zero failures across routes, indexing policy, canonicals, sitemap/robots, HTTPS, slash/legacy redirects, 404 behavior and five crawler user-agent strings. This does not prove actual crawler visits or indexing.
- Live desktop/mobile: no script exceptions, failed HTTP resources or overflow; manager excerpt and WebGL loaded. Screenshots inspected. Mobile navigation opened and closed with Escape.
- All 175 asset/auxiliary URLs also returned 200 on the main domain after publish.
- www/default Netlify hostname redirect permanently to the main domain. Legacy aliases return 301. Preview retains noindex.
- Desk, Campaigns and beats returned 200 before and after migration. `app.ordersounds.com` returned 403 before and after; this is outside the marketing deployment.

Evidence and private rollback settings are saved outside the repository at `../homepage-review/migration-2026-12-02/` relative to the repository root. Do not publish credential/config backups.

## Remaining limits

Post-release `npm audit --omit=dev --json` reported 10 toolchain advisories: 2 critical, 6 high, 1 moderate and 1 low. The saved report is `astro-redesign/output/migration-dependency-audit.json` (ignored, outside the published dist). The dependency graph includes Astro, cross-spawn, devalue, esbuild, Sharp, smol-toml, source-map-js, Vite, Zod and zod-to-ts. Netlify serves static generated files, not the Astro development/SSR server or image-processing endpoint. This distinction does not establish that every advisory is inapplicable to generated content or builds. No server-side request handling or untrusted content ingestion was added. A tested dependency upgrade and advisory-by-advisory assessment remain necessary; this release is not a security clearance. Automated major-version fixes were not applied to the production artifact without regression testing.

The optional WebGL bundle remains large (911 KB raw); earlier Lighthouse performance is below the requested target. Migration does not establish a new performance score. Search Console/Bing ownership, optional IndexNow submission, field performance and discovery outcomes are not claimed complete. Existing legal policies were retained; this is not a legal review.

References: [Netlify API](https://open-api.netlify.com/), [deploy management and rollback](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).
