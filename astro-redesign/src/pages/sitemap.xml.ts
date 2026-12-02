import {canonicalUrl,searchEnvironment} from '../config/search.mjs';
import {publicRoutes} from '../config/routes';
export function GET(){
 const urls=(searchEnvironment.indexable?publicRoutes:[]).map(path=>`<url><loc>${canonicalUrl(path)}</loc></url>`).join('');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
