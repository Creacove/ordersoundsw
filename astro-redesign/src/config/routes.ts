/** Discover static content routes from Astro, never from a manually copied sitemap. */
import {pages} from './seo.mjs';
export const publicRoutes = Object.keys(import.meta.glob('../pages/**/*.astro'))
 .filter(file=>!file.includes('['))
 .map(file=>file.replace('../pages','').replace(/\/index\.astro$/,'/').replace(/\.astro$/,'/'))
 .filter(path=>!pages[path]?.noindex)
 .sort();
