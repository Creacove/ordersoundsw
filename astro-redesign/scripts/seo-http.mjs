import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {canonicalUrl} from '../src/config/search.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const base=new URL(process.argv[2]||'https://ordersounds-hero-preview.netlify.app/');
if(!['https://ordersounds.com','https://ordersounds-hero-preview.netlify.app','http://127.0.0.1:4322'].includes(base.origin)||base.pathname!=='/')throw new Error('Use the canonical site, approved preview or local build server.');
const remote=base.protocol==='https:';
const preview=base.hostname.endsWith('.netlify.app');
const failures=[],results=[];
const check=(value,message)=>{if(!value)failures.push(message);};
async function paths(dir,prefix='/'){
 const list=[];
 for(const entry of await readdir(dir,{withFileTypes:true})){
  if(entry.isDirectory())list.push(...await paths(resolve(dir,entry.name),prefix+entry.name+'/'));
  else if(entry.name==='index.html')list.push(prefix);
 }
 return list;
}
for(const path of await paths(resolve(root,'dist'))){
 const r=await fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(20000)});
 const html=await r.text();
 check(r.status===200,`${path} returned ${r.status}`);
 check(html.includes(`rel="canonical" href="${canonicalUrl(path)}"`),`${path} canonical mismatch`);
 const expected=await readFile(resolve(root,'dist','.'+path,'index.html'),'utf8');
 const title=expected.match(/<title>(.*?)<\/title>/)?.[1];
 check(html.includes(`<title>${title}</title>`),`${path} deployed title differs from build`);
 if(preview){check(/name="robots" content="noindex, follow"/.test(html),`${path} preview HTML is indexable`);check(r.headers.get('x-robots-tag')?.includes('noindex'),`${path} preview lacks noindex header`);}
 if(base.hostname==='ordersounds.com'){check(!/name="robots" content="noindex/.test(html),`${path} production HTML blocks indexing`);check(!r.headers.get('x-robots-tag')?.includes('noindex'),`${path} production header blocks indexing`);}
 results.push({path,status:r.status,robotsHeader:r.headers.get('x-robots-tag'),canonical:canonicalUrl(path)});
}
for(const name of ['robots.txt','sitemap.xml']){
 const r=await fetch(new URL(name,base),{signal:AbortSignal.timeout(20000)});
 check(r.status===200,`${name} status ${r.status}`);
 check((await r.text()).trim()===(await readFile(resolve(root,'dist',name),'utf8')).trim(),`${name} differs from build`);
}
const missing=await fetch(new URL('/missing-search-audit-page-9d80/',base),{redirect:'manual',signal:AbortSignal.timeout(20000)});
check(missing.status===404,`Unknown URL returned ${missing.status}, expected 404`);
check((await missing.text()).includes('noindex'), '404 response lacks noindex');
if(remote){
 const old=await fetch(new URL('/how-it-works/',base),{redirect:'manual',signal:AbortSignal.timeout(20000)});
 check([301,308].includes(old.status)&&old.headers.get('location')?.endsWith('/product/#how-it-works'),'Legacy URL is not a permanent direct redirect');
 const bare=await fetch(new URL('/product',base),{redirect:'manual',signal:AbortSignal.timeout(20000)});
 check([301,308].includes(bare.status)&&new URL(bare.headers.get('location'),base).pathname==='/product/','Trailing slash redirect mismatch');
 const http=await fetch(base.href.replace('https:','http:'),{redirect:'manual',signal:AbortSignal.timeout(20000)});
 check([301,308].includes(http.status)&&http.headers.get('location')?.startsWith('https:'),'HTTP does not permanently redirect to HTTPS');
}
for(const agent of ['Googlebot','bingbot','OAI-SearchBot','Claude-SearchBot','PerplexityBot']){
 const r=await fetch(new URL('/product/',base),{headers:{'user-agent':agent},signal:AbortSignal.timeout(20000)});
 check(r.status===200,`${agent} response ${r.status}`);
 // This tests the response to a string, not a verified provider crawl.
 results.push({agent,status:r.status});
}
const report={base:base.origin,checkedAt:new Date().toISOString(),results,failures};
await mkdir(resolve(root,'output','seo'),{recursive:true});
await writeFile(resolve(root,'output','seo','http.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if(failures.length)process.exitCode=1;
