/** Allowlisted intent categories only. Never return query strings or form values. */
export function publicSourcePath(canonical,robots='') {
 if(/\b(noindex|none)\b/i.test(robots))return null;
 try{const url=new URL(canonical);return url.origin==='https://ordersounds.com'&&!url.search&&!url.hash?url.pathname:null;}catch{return null;}
}
export function classifyDestination(href, origin='https://ordersounds.com') {
 let url;try{url=new URL(href,origin);}catch{return null;}
 if(url.protocol!=='https:'&&url.origin!==origin)return null;
 if(url.hostname==='desk.ordersounds.com')return 'desk_outbound';
 if(url.hostname==='campaigns.ordersounds.com'){
  const view=url.searchParams.get('view');
  return view==='creators'?'campaign_creators_outbound':(!view||view==='artists')?'campaign_artists_outbound':null;
 }
 if(url.origin===origin&&url.pathname==='/contact/'&&['services','team'].includes(url.searchParams.get('interest')))return 'services_contact_intent';
 return null;
}
export function referralCategory(referrer) {
 let host;try{host=new URL(referrer).hostname;}catch{return 'direct_or_unavailable';}
 if(['chatgpt.com','chat.openai.com','perplexity.ai','www.perplexity.ai','claude.ai','copilot.microsoft.com','gemini.google.com'].includes(host))return 'ai_referral';
 if(host==='www.bing.com'||host==='bing.com'||/^(www\.)?google\.[a-z.]+$/.test(host))return 'search_referral';
 if(host==='ordersounds.com'||host.endsWith('.ordersounds.com'))return 'ordersounds_referral';
 return 'other_referral';
}
