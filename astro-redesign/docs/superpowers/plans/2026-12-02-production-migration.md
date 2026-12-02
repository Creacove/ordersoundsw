# Primary-domain migration plan

Goal: publish the verified redesign at the existing ordersounds.com Netlify project with an atomic rollback path. No DNS, email, Desk, Campaigns, beats or marketplace hosting changes.

- [x] Identify existing production site/deploy, save settings and file manifest outside the repository, verify current primary routes and subdomain baseline.
- [x] Preserve existing aliases /desk, /trustco and /publishers as proper 301 redirects. Preserve all existing main navigation/policy routes and /how-it-works redirect. Default production Netlify hostname redirects to the canonical domain.
- [x] Build with explicit production indexing/main-domain assets; execute search tests/gates.
- [x] Create draft production candidate on the existing project. Retain old hashed assets/media for cached HTML compatibility. Verify candidate and confirm old site remains published.
- [x] Publish and lock the tested candidate so the old repository cannot automatically overwrite the redesign. Keep original deploy ID for immediate atomic rollback.
- [x] Verify primary URLs, TLS/HTTPS/www/canonical headers, sitemap, redirects, assets, desktop/mobile demo and subdomain baselines; roll back on material launch failures.
- [x] Record actual release IDs, rollback command and future release procedure. Commit only astro-redesign changes.

Existing performance limitation remains: the approved WebGL opening is below the requested Lighthouse performance target. Migration itself does not remove that limitation or change billing/legal facts. App marketplace 403 was observed before migration and must not be reported as a launch regression.
