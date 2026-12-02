import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateKey, productionUrl, sitemapUrls, assertIndexable, diffManifest, submissionResult, assertProductionEnvironment } from './indexnow-lib.mjs';
import { publish } from './indexnow-publish.mjs';

const productionEnv = { PUBLIC_SEARCH_INDEXABLE: 'true', PUBLIC_DEPLOY_URL: 'https://ordersounds.com' };

test('keys follow protocol length and character bounds without echoing invalid input', () => {
  assert.equal(validateKey('aB12-xyz'), 'aB12-xyz');
  for (const key of ['short', 'a'.repeat(129), '../secret-token', 'contains secret']) {
    assert.throws(() => validateKey(key), (error) => !error.message.includes(key));
  }
});

test('only exact HTTPS production origin and clean canonical URLs are permitted', () => {
  assert.equal(productionUrl('https://ordersounds.com/product/'), 'https://ordersounds.com/product/');
  for (const url of ['http://ordersounds.com/', 'https://www.ordersounds.com/', 'https://ordersounds.com.evil.test/', 'https://ordersounds.com:443/', 'https://ordersounds.com/?x=1', 'https://ordersounds.com/#x', 'https://user@ordersounds.com/', 'https://ordersounds.com/a/../', 'https://ordersounds.com/%2e%2e/', 'https://ordersounds.com\\@evil.test/']) {
    assert.throws(() => productionUrl(url));
  }
});

test('sitemaps reject foreign URLs, entity declarations, and duplicate canonical entries', () => {
  assert.deepEqual(sitemapUrls('<urlset><url><loc>https://ordersounds.com/</loc></url></urlset>'), ['https://ordersounds.com/']);
  for (const xml of ['<!DOCTYPE x><urlset/>', '<sitemapindex/>', '<urlset><loc>https://preview.test/</loc></urlset>', '<urlset><loc>https://ordersounds.com/</loc><loc>https://ordersounds.com/</loc></urlset>']) {
    assert.throws(() => sitemapUrls(xml));
  }
});

test('production HTML must have a matching canonical and no indexing block', () => {
  const html = '<html><head><link href="https://ordersounds.com/" rel="canonical"><meta name="robots" content="index,follow"></head><body><main>Hello</main></body></html>';
  assert.doesNotThrow(() => assertIndexable(html, 'https://ordersounds.com/'));
  for (const blocked of [html.replace('index,follow', 'NOINDEX,follow'), html.replace('name="robots"', 'name="bingbot"').replace('index,follow', 'none'), html.replace('https://ordersounds.com/', 'https://preview.test/'), '<html></html>']) {
    assert.throws(() => assertIndexable(blocked, 'https://ordersounds.com/'));
  }
  assert.throws(() => assertIndexable(html, 'https://ordersounds.com/', 'googlebot: noindex'));
});

test('digest changes produce added, updated and removed URLs while unchanged is a noop', () => {
  const old = { a: '1', b: '2', c: '3' };
  assert.deepEqual(diffManifest({ a: '1', b: '4', d: '5' }, old), { changed: ['b', 'd'], removed: ['c'], urls: ['b', 'd', 'c'] });
  assert.deepEqual(diffManifest(old, old).urls, []);
});

test('only 200 advances successful state; 202 remains pending and retryable', () => {
  assert.equal(submissionResult(200), 'submitted');
  assert.equal(submissionResult(202), 'pending');
  for (const code of [204, 301, 400, 403, 422, 429, 500]) assert.equal(submissionResult(code), 'failed');
});

test('preview indicators and a foreign deployment origin stop production actions', () => {
  assert.doesNotThrow(() => assertProductionEnvironment({ ...productionEnv, CONTEXT: 'production', URL: 'https://ordersounds.com' }));
  for (const env of [{ CONTEXT: 'deploy-preview' }, { VERCEL_ENV: 'preview' }, { PUBLIC_SITE_URL: 'https://preview.test' }, { DEPLOY_PRIME_URL: 'https://preview.test' }, { PUBLIC_DEPLOY_URL: 'https://preview.test' }, { PUBLIC_SEARCH_INDEXABLE: undefined }, { PUBLIC_SEARCH_INDEXABLE: 'false' }]) {
    assert.throws(() => assertProductionEnvironment({ ...productionEnv, ...env }));
  }
});

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'indexnow-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'dist'));
  const html = '<html><head><link rel="canonical" href="https://ordersounds.com/"></head><body><main>Public content</main></body></html>';
  const sitemap = '<urlset><url><loc>https://ordersounds.com/</loc></url></urlset>';
  await writeFile(join(root, 'dist', 'index.html'), html);
  await writeFile(join(root, 'dist', 'sitemap.xml'), sitemap);
  return { root, html, sitemap };
}

test('default dry-run does not perform network requests or create state', async (t) => {
  const { root } = await fixture(t);
  const result = await publish({ root, env: productionEnv, log() {}, fetcher() { throw new Error('Unexpected network request'); } });
  assert.equal(result.status, 'dry-run');
  await assert.rejects(readFile(join(root, 'output', 'indexnow', 'submitted.json')), { code: 'ENOENT' });
});

test('pending submission retries and only a subsequent 200 advances successful digests', async (t) => {
  const { root, html, sitemap } = await fixture(t);
  const key = 'test-only-fixture';
  let status = 202;
  let submissions = 0;
  const options = { root, args: ['--submit'], env: { ...productionEnv, INDEXNOW_KEY: key }, log() {}, async fetcher(url, init) {
    if (url === 'https://ordersounds.com/sitemap.xml') return new Response(sitemap);
    if (url === `https://ordersounds.com/${key}.txt`) return new Response(key);
    if (url === 'https://ordersounds.com/') return new Response(html);
    assert.equal(url, 'https://api.indexnow.org/indexnow');
    assert.equal(init.method, 'POST');
    assert.equal(JSON.parse(init.body).host, 'ordersounds.com');
    submissions++;
    return new Response('', { status });
  } };
  await assert.rejects(publish(options), /202.*pending/);
  await assert.rejects(readFile(join(root, 'output', 'indexnow', 'submitted.json')), { code: 'ENOENT' });
  assert.equal((await readFile(join(root, 'output', 'indexnow', 'pending.json'), 'utf8')).includes(key), false);
  status = 200;
  assert.equal((await publish(options)).status, 'submitted');
  assert.equal(submissions, 2);
  assert.equal((await publish(options)).status, 'unchanged');
  assert.equal(submissions, 2);
});

test('a live noindex or stale HTML aborts before the IndexNow endpoint', async (t) => {
  const { root, html, sitemap } = await fixture(t);
  for (const kind of ['noindex', 'stale', 'hud']) {
    await assert.rejects(publish({ root, args: ['--submit'], env: { ...productionEnv, INDEXNOW_KEY: 'test-only-fixture' }, log() {}, async fetcher(url) {
      if (url.endsWith('/sitemap.xml')) return new Response(sitemap);
      if (url.endsWith('.txt')) return new Response('test-only-fixture');
      assert.equal(url, 'https://ordersounds.com/');
      const remote = kind === 'stale' ? html.replace('Public', 'Old public') : kind === 'hud' ? html.replace('</body>', '<script src="/.netlify/scripts/hud?variant=public"></script></body>') : html;
      return new Response(remote, { headers: kind === 'noindex' ? { 'x-robots-tag': 'noindex' } : {} });
    } }), kind === 'noindex' ? /blocks indexing/ : /differs from dist/);
  }
});

test('unconfigured preview dry-run skips an empty sitemap without network or state writes', async (t) => {
  const { root } = await fixture(t);
  await writeFile(join(root, 'dist', 'sitemap.xml'), '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
  assert.equal((await publish({ root, env: {}, log() {}, fetcher() { throw new Error('Unexpected request'); } })).status, 'skipped');
  await assert.rejects(publish({ root, args: ['--submit'], env: {}, log() {} }), /PUBLIC_SEARCH_INDEXABLE/);
  await assert.rejects(readFile(join(root, 'output', 'indexnow', 'submitted.json')), { code: 'ENOENT' });
});
