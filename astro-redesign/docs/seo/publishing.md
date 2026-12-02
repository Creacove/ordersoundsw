# Search publishing workflow

Production is live on the existing ordersounds Netlify project. Its published deploy is locked because the Git integration still points to the previous website. See [release and rollback instructions](../PRODUCTION_MIGRATION_2026-12-02.md) before publishing. Stage and verify a new draft, then explicitly publish/lock that deploy; do not unlock the obsolete integration.

This repository can notify IndexNow after a verified production deployment. It does not use the Google Indexing API. Submission is a discovery notification and does not guarantee crawling, indexing or ranking.

## Optional account verification

Create or use the company's Google Search Console and Bing Webmaster Tools accounts, add `https://ordersounds.com`, and obtain each platform's HTML verification token. Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION` in the production build environment. The shared metadata layout emits the corresponding verification meta tags when configured. These public verification values are separate from the IndexNow key. Deploy, then complete verification in the platform UI. Submit `https://ordersounds.com/sitemap.xml` in each account. Account ownership and dashboard access require the site owner; no account, purchase or DNS change is performed by these scripts.

## Build integration

Use Node.js 22 or newer. No additional dependencies are required. Generate a random protocol-compatible key locally and save it directly in your deployment secret manager as `INDEXNOW_KEY`; do not commit it, include it in browser JavaScript, echo it in CI output, or prefix it with `PUBLIC_`. It must contain 8–128 letters, digits or hyphens. The necessary public `{key}.txt` file is the only website exposure.

Run the optional generator **after** Astro's clean build:

```json
{
  "build": "astro build && node scripts/search-artifacts.mjs && node scripts/indexnow-key.mjs && node scripts/seo-audit.mjs",
  "search:publish": "node scripts/indexnow-publish.mjs",
  "test:search": "node --test tests/*.test.mjs scripts/indexnow.test.mjs"
}
```

These are package-script integration entries. Set `PUBLIC_SEARCH_INDEXABLE=true` and `PUBLIC_DEPLOY_URL=https://ordersounds.com` only for the canonical production build and publishing job. The generator omits the file when `INDEXNOW_KEY` is unset or search indexing is disabled and reports that it was skipped. Invalid configured keys and conflicting preview/origin indicators cause a nonzero exit. Restrict the key to production deployment scope. It writes directly into `dist` and never stores the value in source, logs or submission state. Rotate a key by updating the production environment and deploying a fresh build, which removes the previous dist artifact. Keep `dist`, environment files and `output` ignored by Git.

## Deployment and notification

1. Build with the production environment, then deploy `dist` to `https://ordersounds.com`.
2. Retain this exact build locally or in the deployment job. Run `npm run search:publish` (or `node scripts/indexnow-publish.mjs`) with the same production flags to inspect the local manifest delta. Dry-run is the default; it performs no network requests, writes no state, and does not claim production has been verified. When `PUBLIC_SEARCH_INDEXABLE` is not exactly `true`, dry-run reports a safe skip before reading the intentionally empty preview sitemap. Explicit `--submit` fails unless indexing is enabled and a canonical deployment origin is configured.
3. After the deployment is live, run `npm run search:publish -- --submit` (or `node scripts/indexnow-publish.mjs --submit`) with `INDEXNOW_KEY` in the environment. This is the only mode which can send a notification.

Before contacting IndexNow, submit mode fetches the production sitemap, the verification file and every current canonical page. Redirects are refused for these checks. The sitemap must use only the exact HTTPS production origin and match the local built sitemap. Every page must return HTTP 200, have exactly one matching canonical, contain initial HTML main content, have no `noindex`/`none` robots directive in HTML or `X-Robots-Tag`, and match its local built HTML digest. CDN HTML rewriting can fail the exact digest check: preserve the deploy artifact and disable rewriting before retrying. Preview or stale builds cannot satisfy these checks. A known preview environment (`CONTEXT`, `VERCEL_ENV`, or Cloudflare branch indicators) or conflicting explicit site/deploy origin, including `PUBLIC_DEPLOY_URL`, stops the command.

Digest comparison deliberately retains hosting scripts as page content. Read-only requests to the live homepage on 2 December 2026 (Node's default user agent and `Mozilla/5.0`) returned HTTP 200 without a `/.netlify/scripts/hud?variant=public` script, so its exact injected markup could not be established. A deployment with that HUD injection safely refuses submission until the production HUD injection is disabled or an exact, independently verified normalization rule is implemented. The tests confirm that an added HUD script remains a digest mismatch; no general script or content stripping is applied.

The script hashes built HTML per sitemap URL using SHA-256. It compares those digests with `output/indexnow/submitted.json`, which records only the prior fully acknowledged submission. New and changed URLs are notified; unchanged URLs are omitted. URLs removed since the prior successful manifest are included only after production confirms HTTP 404/410 or a permanent 301/308 redirect to a current production canonical. It submits batches of at most 10,000 URLs to the fixed `https://api.indexnow.org/indexnow` endpoint and never accepts an arbitrary destination or host from command-line arguments.

The first run has no baseline and therefore plans all local sitemap URLs. Retain and restore the ignored `output/indexnow/` directory across deployment jobs, outside `dist`, with access restricted to the publishing job. Start the job only after deployment completion. Serialize deployments and publishing jobs: a local lock prevents concurrent writers on one workspace, but does not coordinate independent CI machines. Do not serve `output` publicly. Losing this state causes a full submission next time; do not fabricate a baseline. The state never contains the verification key. A rotated key does not force resubmission of unchanged pages.

## Failures and retries

Only HTTP 200 advances the successful manifest. The official protocol defines HTTP 202 as received with key validation pending; this workflow records a key-free pending summary, exits nonzero, and keeps the prior manifest so a later manual retry includes the same changes. HTTP 400/403/422/429 and other statuses also exit nonzero without advancing success. Investigate format, key ownership or throttling as appropriate. Network failures report failure without printing key-bearing URLs. Retry after resolving the cause; use delayed/manual retries for throttling rather than a tight loop.

When multiple batches are needed, the successful baseline advances only after all receive HTTP 200. A partial failure can resend an earlier acknowledged batch on retry; this favors a complete retry over losing changes. `pending.json` is informational and never suppresses future submissions. A process killed mid-run can leave `publish.lock`; verify that no publication is active before removing that lock. Successful state uses an atomic file replacement. Keep the same state file until the command finishes.

## Verification

```sh
node --test scripts/indexnow.test.mjs
node scripts/indexnow-publish.mjs --dry-run
```

The tests use local temporary fixtures and an injected fetch implementation. They never call a real IndexNow endpoint. The production notification command is deliberately manual and is not invoked by a normal build.

Protocol source: [IndexNow documentation](https://www.indexnow.org/documentation), consulted 2 December 2026. It specifies changed/deleted URL notifications, key format and ownership files, the 10,000 URL batch limit, and HTTP response meanings. A 200 acknowledges receipt; a 202 has pending key validation. Participating engines share submitted URLs.
