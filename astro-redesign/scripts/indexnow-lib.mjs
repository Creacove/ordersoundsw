import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

export const ORIGIN = 'https://ordersounds.com';
export function validateKey(key) {
  if (typeof key !== 'string' || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error('INDEXNOW_KEY must contain 8–128 letters, digits or hyphens.');
  return key;
}

export function productionUrl(value) {
  let url;
  try { url = new URL(value); } catch { throw new Error('Invalid canonical production URL.'); }
  // Compare serialized URL too: URL parsing otherwise silently normalizes credentials,
  // default ports, dot segments, escaped hostnames and backslashes.
  if (url.origin !== ORIGIN || url.username || url.password || url.search || url.hash || url.href !== value || /[\\]|%2e|%2f|%5c/i.test(value)) {
    throw new Error('Only clean canonical https://ordersounds.com URLs are allowed.');
  }
  return url.href;
}

export function assertProductionEnvironment(env) {
  if (env.PUBLIC_SEARCH_INDEXABLE !== 'true') throw new Error('PUBLIC_SEARCH_INDEXABLE=true is required for production IndexNow actions.');
  if ((env.CONTEXT && env.CONTEXT !== 'production') || (env.VERCEL_ENV && env.VERCEL_ENV !== 'production') || (env.CF_PAGES && env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== 'main')) {
    throw new Error('Preview/development environments cannot publish IndexNow notifications.');
  }
  for (const name of ['PUBLIC_SITE_URL', 'PUBLIC_DEPLOY_URL', 'SITE_URL', 'URL', 'DEPLOY_PRIME_URL']) {
    if (env[name] && env[name] !== ORIGIN && env[name] !== `${ORIGIN}/`) throw new Error(`Production origin mismatch in ${name}.`);
  }
  if (!(env.PUBLIC_DEPLOY_URL || env.DEPLOY_PRIME_URL || env.URL)) throw new Error('A canonical production deployment origin must be configured using PUBLIC_DEPLOY_URL.');
}

export function sitemapUrls(xml) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml) || !/<urlset(?:\s|>)/i.test(xml) || /<sitemapindex/i.test(xml)) throw new Error('Expected a URL sitemap without entity declarations.');
  const urls = [...xml.matchAll(/<loc\b[^>]*>([^<]*)<\/loc>/gi)].map((match) => productionUrl(match[1].trim()));
  if (!urls.length || new Set(urls).size !== urls.length) throw new Error('Sitemap must contain unique production URLs.');
  return urls.sort();
}

function attributes(tag) {
  const result = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) result[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4];
  return result;
}

export function assertIndexable(html, url, robotsHeader = '') {
  if (/\b(noindex|none)\b/i.test(robotsHeader)) throw new Error(`Production X-Robots-Tag blocks indexing: ${url}`);
  const canonicals = [];
  for (const match of html.matchAll(/<(meta|link)\b[^>]*>/gi)) {
    const attrs = attributes(match[0]);
    if (match[1].toLowerCase() === 'link' && attrs.rel?.toLowerCase().split(/\s+/).includes('canonical')) canonicals.push(attrs.href);
    if (match[1].toLowerCase() === 'meta' && /^(robots|.*bot.*)$/i.test(attrs.name ?? '') && /\b(noindex|none)\b/i.test(attrs.content ?? '')) throw new Error(`HTML blocks indexing: ${url}`);
  }
  if (canonicals.length !== 1 || canonicals[0] !== url) throw new Error(`Expected exactly one matching canonical: ${url}`);
  productionUrl(canonicals[0]);
  if (!/<main\b[^>]*>[\s\S]*\S[\s\S]*<\/main>/i.test(html)) throw new Error(`Missing server-rendered main content: ${url}`);
}

export const digest = (html) => createHash('sha256').update(html).digest('hex');

export async function buildManifest(dist) {
  const urls = sitemapUrls(await readFile(resolve(dist, 'sitemap.xml'), 'utf8'));
  const manifest = {};
  for (const url of urls) {
    const pathname = decodeURIComponent(new URL(url).pathname);
    const relative = pathname.replace(/^\//, '');
    const file = resolve(dist, relative.endsWith('/') || !relative ? `${relative}index.html` : relative.endsWith('.html') ? relative : `${relative}/index.html`);
    if (!file.startsWith(`${resolve(dist)}${sep}`)) throw new Error('HTML path escapes dist.');
    const html = await readFile(file, 'utf8');
    assertIndexable(html, url);
    manifest[url] = digest(html);
  }
  return manifest;
}

export function diffManifest(current, previous) {
  const changed = Object.keys(current).filter((url) => current[url] !== previous[url]).sort();
  const removed = Object.keys(previous).filter((url) => !Object.hasOwn(current, url)).sort();
  return { changed, removed, urls: [...changed, ...removed] };
}

export function submissionResult(status) {
  return status === 200 ? 'submitted' : status === 202 ? 'pending' : 'failed';
}

export function validateState(state) {
  if (state.version !== 1 || !state.urls || typeof state.urls !== 'object' || Array.isArray(state.urls)) throw new Error('Invalid IndexNow state schema. Restore a known good state or review and remove the file.');
  for (const [url, hash] of Object.entries(state.urls)) {
    productionUrl(url);
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new Error('Invalid digest in IndexNow state.');
  }
  return state.urls;
}
