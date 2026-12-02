/** Dependency-free generated-HTML quality gate; does not certify search indexing. */
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,relative,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {canonicalUrl,resolveSearchEnvironment} from '../src/config/search.mjs';
import {pages as registry} from '../src/config/seo.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const dist=resolve(root,'dist');
const failures=[],warnings=[];
const check=(condition,message)=>{if(!condition)failures.push(message);};
const decode=value=>value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n));
function attrs(tag){const result={};for(const m of tag.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))result[m[1].toLowerCase()]=decode(m[2]??m[3]??m[4]??'');return result;}
const tags=(html,name)=>[...html.matchAll(new RegExp(`<${name}\\b[^>]*>`,'gi'))].map(m=>attrs(m[0]));
const text=html=>decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
async function files(directory){const entries=await readdir(directory,{withFileTypes:true});return (await Promise.all(entries.map(entry=>entry.isDirectory()?files(resolve(directory,entry.name)):[resolve(directory,entry.name)]))).flat();}
const allFiles=await files(dist);
const htmlFiles=allFiles.filter(file=>file.endsWith('.html'));
const pages=new Map();
for(const file of htmlFiles){const rel=relative(dist,file).replaceAll('\\','/');const path=rel==='index.html'?'/':rel==='404.html'?'/404/':'/'+rel.replace(/index\.html$/,'');pages.set(path,{file,html:await readFile(file,'utf8')});}
const build=JSON.parse(await readFile(resolve(dist,'search-build.json'),'utf8'));
const environment=resolveSearchEnvironment(process.env);
check(build.indexable===environment.indexable,'Build deployment policy does not match current environment. Rebuild with the intended settings.');
const titles=new Set(),descriptions=new Set(),links=new Map();
for(const [path,{html}] of pages){
 const prefix=`${path}: `;
 const metas=tags(html,'meta'),anchors=tags(html,'a'),images=tags(html,'img');
 const titleMatches=[...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
 const title=decode(titleMatches[0]?.[1]||'');
 const description=metas.filter(m=>m.name==='description');
 check(titleMatches.length===1&&title.length>10,prefix+'missing/ambiguous title');
 check(!titles.has(title),prefix+'duplicate title');titles.add(title);
 check(description.length===1&&description[0].content?.length>35,prefix+'missing/ambiguous description');
 check(!descriptions.has(description[0]?.content),prefix+'duplicate description');descriptions.add(description[0]?.content);
 if(title.length>70)warnings.push(prefix+`title is ${title.length} characters; check search presentation`);
 const canonical=tags(html,'link').filter(l=>l.rel==='canonical');
 check(canonical.length===1&&canonical[0].href===canonicalUrl(path),prefix+'canonical mismatch');
 const robots=metas.filter(m=>m.name==='robots');
 const noindex=registry[path]?.noindex||!environment.indexable;
 check(robots.length===1,prefix+'missing/duplicate robots');
 check(noindex?/\bnoindex\b/.test(robots[0]?.content):/^index, follow/.test(robots[0]?.content),prefix+'incorrect indexing directive');
 check(/<html\b[^>]*lang="en"/.test(html),prefix+'language missing');
 check((html.match(/<h1\b/gi)||[]).length===1,prefix+'expected one H1');
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
 check(text(main).length>100,prefix+'critical content missing from initial HTML');
 check(anchors.some(a=>a.href==='/product/'),prefix+'missing crawlable product link');
 for(const field of ['og:title','og:description','og:url','og:image','og:image:alt'])check(metas.some(m=>m.property===field&&m.content),prefix+`missing ${field}`);
 check(metas.some(m=>m.name==='twitter:card'&&m.content==='summary_large_image'),prefix+'missing sharing card');
 const image=metas.find(m=>m.property==='og:image')?.content;
 if(image){const local=resolve(dist,'.'+new URL(image).pathname);check(allFiles.includes(local),prefix+'social image missing');}
 const jsonScripts=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
 check(jsonScripts.length===1,prefix+'missing/duplicate entity graph');
 try{
  const graph=JSON.parse(jsonScripts[0]?.[1]||'{}');
  check(graph['@context']==='https://schema.org'&&Array.isArray(graph['@graph']),prefix+'invalid graph');
  const nodes=graph['@graph']||[];
  check(nodes.some(n=>n['@type']==='Organization')&&nodes.some(n=>n['@type']==='WebSite'),prefix+'identity entities missing');
  check(nodes.some(n=>n['@id']===canonicalUrl(path)+'#webpage'&&n.url===canonicalUrl(path)),prefix+'page entity mismatch');
  check(new Set(nodes.map(n=>n['@id'])).size===nodes.length,prefix+'duplicate entity IDs');
  const allowed=new Set(['Organization','WebSite','WebPage','AboutPage','ContactPage','WebApplication','Service','Person']);
  check(nodes.every(n=>allowed.has(n['@type'])),prefix+'unreviewed schema type');
 }catch{check(false,prefix+'malformed JSON-LD');}
 for(const img of images){
  check(Object.hasOwn(img,'alt'),prefix+'image missing alt');
  if(!img.width||!img.height)warnings.push(prefix+'image without HTML dimensions: '+img.src);
  for(const variant of (img.srcset||'').split(',').filter(Boolean)){const source=variant.trim().split(/\s+/)[0];if(source.startsWith('/'))check(allFiles.includes(resolve(dist,'.'+source)),prefix+'missing responsive image '+source);}
 }
 links.set(path,[]);
 for(const anchor of anchors){
  if(!anchor.href||/^(mailto:|tel:|javascript:)/i.test(anchor.href))continue;
  let url;try{url=new URL(anchor.href,canonicalUrl(path));}catch{check(false,prefix+'invalid link');continue;}
  if(url.origin!=='https://ordersounds.com')continue;
  if(url.pathname==='/how-it-works/')continue; // Explicit legacy redirect, tested over HTTP.
  const target=new URL(canonicalUrl(url.pathname)).pathname;
  const targetPage=pages.get(target);
  check(Boolean(targetPage)||allFiles.includes(resolve(dist,'.'+url.pathname)),prefix+'broken internal link '+anchor.href);
  if(targetPage){links.get(path).push(target);if(url.hash){const ids=new Set(tags(targetPage.html,'[a-zA-Z][\\w:-]*').map(t=>t.id).filter(Boolean));check(ids.has(decodeURIComponent(url.hash.slice(1))),prefix+'missing anchor '+anchor.href);}}
 }
 for(const tag of [...images,...tags(html,'script'),...tags(html,'link')]){
  const value=tag.src||(tag.rel==='stylesheet'||tag.rel==='preload'?tag.href:null);
  if(value?.startsWith('/')&&!value.startsWith('//'))check(allFiles.includes(resolve(dist,'.'+value.split('?')[0])),prefix+'missing resource '+value);
 }
}
const reached=new Set(['/']);const queue=['/'];while(queue.length){for(const target of links.get(queue.shift())||[])if(!reached.has(target)){reached.add(target);queue.push(target);}}
for(const path of pages.keys())if(!registry[path]?.noindex)check(reached.has(path),'Orphan page: '+path);
const sitemap=await readFile(resolve(dist,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const expected=environment.indexable?[...pages.keys()].filter(path=>!registry[path]?.noindex).map(canonicalUrl).sort():[];
check(JSON.stringify(urls.slice().sort())===JSON.stringify(expected),'Sitemap differs from actual indexable HTML routes');
check(!/<lastmod>/.test(sitemap),'Review lastmod provenance before enabling dates');
const robots=await readFile(resolve(dist,'robots.txt'),'utf8');
check(/User-agent: \*\s+Allow: \//.test(robots)&&!/^Disallow: \/$/m.test(robots),'Unexpected public crawler restriction');
check(!/GPTBot|ClaudeBot|Google-Extended/.test(robots),'Unexpected training policy change');
check(environment.indexable?robots.includes('Sitemap: https://ordersounds.com/sitemap.xml'):!robots.includes('Sitemap:'),'Robots sitemap policy mismatch');
const headers=await readFile(resolve(dist,'_headers'),'utf8');
check(environment.indexable?!headers.split('/_astro/')[0].includes('noindex'):headers.split('/_astro/')[0].includes('X-Robots-Tag: noindex'),'Header indexing policy mismatch');
const bundles=allFiles.filter(file=>/\.(m?js|css)$/.test(file)&&file.includes('_astro'));
for(const file of bundles){const size=(await stat(file)).size;check(size<=1_050_000,`Bundle exceeds 1.05MB reviewed ceiling: ${relative(dist,file)} (${size})`);if(size>500_000)warnings.push(`Large optional WebGL bundle: ${relative(dist,file)} (${size} bytes)`);}
console.log(JSON.stringify({mode:environment.indexable?'production':'preview',htmlPages:pages.size,sitemapUrls:urls.length,failures,warnings},null,2));
if(failures.length)process.exitCode=1;
