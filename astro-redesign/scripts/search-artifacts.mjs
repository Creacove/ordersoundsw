import {writeFile} from 'node:fs/promises';
import {resolveSearchEnvironment} from '../src/config/search.mjs';
const {indexable}=resolveSearchEnvironment(process.env);
// Fixed-name images/fonts can change; revalidate them. Only Astro's hashed
// bundles get immutable caching. Do not add an SPA fallback (it creates soft 404s).
const headers=`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Cache-Control: public, max-age=0, must-revalidate
${indexable?'':'  X-Robots-Tag: noindex, follow\n'}
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/404.html
  X-Robots-Tag: noindex, follow

/404/
  X-Robots-Tag: noindex, follow

/search-build.json
  X-Robots-Tag: noindex, follow
`;
await writeFile(new URL('../dist/_headers',import.meta.url),headers);
await writeFile(new URL('../dist/search-build.json',import.meta.url),JSON.stringify({version:1,indexable,canonicalOrigin:'https://ordersounds.com'})+'\n');
console.log(`Search deployment policy: ${indexable?'canonical production (indexable)':'preview/local (noindex)'}`);
