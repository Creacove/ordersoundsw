import { mkdir, open, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ORIGIN, validateKey, productionUrl, assertProductionEnvironment, sitemapUrls, assertIndexable, digest, buildManifest, diffManifest, submissionResult, validateState } from './indexnow-lib.mjs';

const project = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function atomicJson(path, value) {
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
  await rename(temporary, path);
}

async function fetchProduction(fetcher, url) {
  productionUrl(url);
  let response;
  try { response = await fetcher(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) }); }
  catch { throw new Error('Production verification network request failed; successful state was not advanced.'); }
  if (response.url && response.url !== url) throw new Error('Production verification URL changed unexpectedly.');
  return response;
}

export async function publish({ args = [], env = process.env, root = project, fetcher = fetch, log = console.log } = {}) {
  if (args.some((arg) => !['--submit', '--dry-run'].includes(arg)) || (args.includes('--submit') && args.includes('--dry-run'))) throw new Error('Usage: node scripts/indexnow-publish.mjs [--dry-run | --submit]');
  const submit = args.includes('--submit');
  if (!submit && env.PUBLIC_SEARCH_INDEXABLE !== 'true') {
    log('Skipped: search indexing is disabled for this build environment. No requests sent and no state written.');
    return { status: 'skipped', changed: [], removed: [], urls: [] };
  }
  assertProductionEnvironment(env);
  const output = resolve(root, 'output', 'indexnow');
  const stateFile = resolve(output, 'submitted.json');
  let lock;
  if (submit) {
    await mkdir(output, { recursive: true });
    try { lock = await open(resolve(output, 'publish.lock'), 'wx'); }
    catch { throw new Error('IndexNow publication lock exists or cannot be created. Check active jobs before removing a stale lock.'); }
  }
  try {
    let previous = {};
    try { previous = validateState(JSON.parse(await readFile(stateFile, 'utf8'))); }
    catch (error) { if (error.code !== 'ENOENT') throw new Error('Cannot read valid successful IndexNow state; review output/indexnow/submitted.json.'); }
    const current = await buildManifest(resolve(root, 'dist'));
    const diff = diffManifest(current, previous);
    log(`${submit ? 'Submit' : 'Dry run'}: ${diff.changed.length} added/changed, ${diff.removed.length} removed URLs.`);
    if (!diff.urls.length) { log('Unchanged: no notification needed.'); return { status: 'unchanged', ...diff }; }
    if (!submit) {
      log('No requests sent and no state written. Production/key/deployed-content verification runs with --submit.');
      return { status: 'dry-run', ...diff };
    }
    const key = validateKey(env.INDEXNOW_KEY);
    const keyLocation = `${ORIGIN}/${key}.txt`;
    const remoteSitemap = await fetchProduction(fetcher, `${ORIGIN}/sitemap.xml`);
    if (remoteSitemap.status !== 200) throw new Error(`Production sitemap returned HTTP ${remoteSitemap.status}.`);
    const remoteUrls = sitemapUrls(await remoteSitemap.text());
    if (JSON.stringify(remoteUrls) !== JSON.stringify(Object.keys(current).sort())) throw new Error('Production sitemap differs from dist. Deploy this build before publishing.');
    const keyResponse = await fetchProduction(fetcher, keyLocation);
    if (keyResponse.status !== 200 || (await keyResponse.text()).trim() !== key) throw new Error('Production IndexNow key file does not match the configured key (value omitted).');
    // Validate every current page, not just changed pages: a production-wide noindex
    // header or a stale deployment must never be mistaken for a successful publish.
    for (const [url, hash] of Object.entries(current)) {
      const response = await fetchProduction(fetcher, url);
      if (response.status !== 200) throw new Error(`Production page returned HTTP ${response.status}: ${url}`);
      const html = await response.text();
      assertIndexable(html, url, response.headers.get('x-robots-tag') ?? '');
      if (digest(html) !== hash) throw new Error(`Production HTML differs from dist: ${url}. Deploy this build before publishing.`);
    }
    for (const url of diff.removed) {
      const response = await fetchProduction(fetcher, url);
      if ([404, 410].includes(response.status)) continue;
      if ([301, 308].includes(response.status)) {
        const target = productionUrl(new URL(response.headers.get('location') ?? '', url).href);
        if (Object.hasOwn(current, target)) continue;
      }
      throw new Error(`Removed URL is not a confirmed 404/410 or permanent redirect to a current canonical: ${url}`);
    }
    for (let offset = 0; offset < diff.urls.length; offset += 10000) {
      let response;
      try {
        response = await fetcher('https://api.indexnow.org/indexnow', {
          method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
          headers: { 'content-type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ host: 'ordersounds.com', key, keyLocation, urlList: diff.urls.slice(offset, offset + 10000) }),
        });
      } catch { throw new Error('IndexNow network request failed; successful state was not advanced. Retry after checking connectivity.'); }
      const result = submissionResult(response.status);
      if (result !== 'submitted') {
        await atomicJson(resolve(output, 'pending.json'), { version: 1, status: result, httpStatus: response.status, attemptedAt: new Date().toISOString(), urls: diff.urls });
        throw new Error(result === 'pending' ? 'IndexNow HTTP 202: key validation pending. Successful state was not advanced; retry later.' : `IndexNow HTTP ${response.status}: submission failed; successful state was not advanced.`);
      }
    }
    await atomicJson(stateFile, { version: 1, submittedAt: new Date().toISOString(), urls: current });
    await rm(resolve(output, 'pending.json'), { force: true });
    log(`IndexNow acknowledged ${diff.urls.length} URLs with HTTP 200. This does not guarantee indexing.`);
    return { status: 'submitted', ...diff };
  } finally {
    if (lock) { await lock.close(); await rm(resolve(output, 'publish.lock'), { force: true }); }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  publish({ args: process.argv.slice(2) }).catch((error) => {
    // Network/library errors can include URLs containing the verification key.
    const message = process.env.INDEXNOW_KEY ? error.message.split(process.env.INDEXNOW_KEY).join('[redacted]') : error.message;
    console.error(`IndexNow: ${message}`);
    process.exitCode = 1;
  });
}
