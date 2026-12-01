import {site} from '../config/site';
export function GET(){return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml',site.origin).href}\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});}
