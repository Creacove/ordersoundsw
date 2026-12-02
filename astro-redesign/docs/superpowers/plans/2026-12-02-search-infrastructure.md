# Search infrastructure implementation plan

> **For agentic workers:** Use superpowers:subagent-driven-development for independent research/workflow tasks; root integrates and verifies the architecture.

**Goal:** Make the existing static marketing website crawlable, accurately described and safe to publish, with permanent search quality gates.

**Architecture:** Keep Astro static rendering and the approved interface. Centralize page identity and entity relationships; derive discovery files from actual routes; require explicit, validated production deployment settings for indexing. Keep indexing notification separate from rendering and fail safely on preview hosts.

**Tech stack:** Existing Astro, dependency-free Node scripts and node:test, Netlify static headers, external Lighthouse/Playwright QA.

## Tasks

- [x] Research current official platform guidance and five real competitors; record sources, product boundaries, keyword ownership, content roadmap and measurement protocol in docs/seo/.
- [x] Add configuration tests for production opt-in, preview rejection, canonical normalization and safe entity serialization. Run failing tests before implementing src/config/search.mjs and src/config/seo.mjs.
- [x] Integrate metadata and factual Organization/WebSite/page/product/service graph in BaseLayout. Share a route metadata registry; preserve headings/art/motion. Improve About's existing introduction to name the actual offers and audience.
- [x] Derive sitemap and robots from actual Astro routes and deployment policy. Keep preview crawlable to see noindex; do not introduce training-bot permission changes. Generate Netlify noindex/cache headers after build. Add optional verification tags.
- [x] Implement guarded IndexNow key generation, change manifest, dry run and explicit production submission with tests. Do not submit the old primary-domain site or staging URLs.
- [x] Add postbuild gates for metadata, canonical, initial HTML, entities, links/assets/anchors, robots, sitemap, orphan routes and bundle budgets; use build itself as the existing deployment quality gate (no root workflow edits).
- [x] Run both preview and production fixture builds, config/workflow tests, raw HTTP/status/redirect tests, no-JS mobile rendering, accessibility and representative mobile Lighthouse audits. Record lab results separately from unavailable field data.
- [x] Deploy verified preview artifact with noindex; verify actual headers and public content. Document migration, account/verification setup, remaining evidence and 30/60/90 growth work. Commit only astro-redesign files.

## Acceptance boundaries

No invented prices, reviews, company profiles, success data or search metrics. No design overhaul, AI-only content, speculative ranking files or thin pages. Production domain currently serves the former website; release on the preview does not migrate that domain. Search Console/Bing ownership, primary-domain deployment, verified product pricing, customer permissions and real-user telemetry remain external gates when access/evidence is absent.

Execution note: production activation and field performance targets remain open external/performance requirements; checked tasks represent work executed and documented, not claims that those outcomes are achieved.
