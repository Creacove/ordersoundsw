import {classifyDestination,referralCategory,publicSourcePath} from '../config/measurement.mjs';
// Disabled by default. This adapter neither collects nor transmits data. An
// approved analytics integration can consume the event after its consent gate.
if(import.meta.env.PUBLIC_ANALYTICS_EVENTS==='true'){
 const sourcePath=publicSourcePath(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href,document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content);
 document.addEventListener('click',event=>{
  if(!sourcePath)return;
  const link=(event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
  if(!link)return;
  const name=classifyDestination(link.href,location.origin);
  if(!name)return;
  document.dispatchEvent(new CustomEvent('ordersounds:marketing-intent',{detail:{
   name,sourcePath,referralCategory:referralCategory(document.referrer),
  }}));
 });
}
