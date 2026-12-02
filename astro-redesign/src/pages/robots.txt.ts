import {site} from '../config/site';
import {searchEnvironment} from '../config/search.mjs';
export function GET(){
 // Crawlable previews let engines observe their noindex response. No training
 // bot rules are added: existing wildcard preferences remain unchanged.
 const sitemap=searchEnvironment.indexable?`\nSitemap: ${new URL('/sitemap.xml',site.origin).href}\n`:'';
 return new Response(`# Public marketing content only. Access controls belong on private applications.\nUser-agent: *\nAllow: /\n${sitemap}`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
