import {canonicalUrl} from './search.mjs';

/** Editorial page identity. New static routes enter the sitemap automatically;
 * supply explicit title/description through the shared layout or this registry. */
export const pages = {
 '/': {title:'OrderSounds — Your AI music manager in Desk', description:'An AI music manager for independent artists, with OrderSounds services for management, marketing and rollouts. Turn conversations into work that moves your music forward.',label:'OrderSounds',image:'/social/ordersounds-desk.png'},
 '/product/': {title:'Desk — AI music manager for independent artists | OrderSounds',description:'Meet your AI music manager in Desk. Make career decisions, prepare release materials and keep the next action connected to your music and goals.',label:'Desk',entity:'desk'},
 '/services/': {title:'Artist management, marketing and rollouts | OrderSounds',description:'Work with the OrderSounds team on management, marketing and release rollouts. Agree the scope, responsibilities and costs, then manage delivery through Desk.',label:'Work with OrderSounds',entity:'services'},
 '/for-teams/': {title:'Desk for artist managers and music teams | OrderSounds',description:'Keep your artist’s direction, team responsibilities, materials and approvals connected in Desk. Work with your existing manager and collaborators.',label:'Desk for teams',entity:'desk'},
 '/pricing/': {title:'Desk pricing — Software, services and campaigns | OrderSounds',description:'Compare the ways to work with OrderSounds: Desk software, agreed human management or a separate creator campaign. Check current software plans in Desk.',label:'Desk pricing',entity:'desk'},
 '/about/': {title:'About OrderSounds — Desk and the team behind the music',description:'OrderSounds builds Desk, an AI music manager for independent artists and their teams, and offers agreed management, marketing and rollout services.',label:'About OrderSounds',type:'AboutPage'},
 '/contact/': {title:'Contact OrderSounds — Artist management and music marketing',description:'Tell OrderSounds about your music, your team and the work you need help moving forward. Prepare an inquiry about management, marketing or a release.',label:'Contact',type:'ContactPage'},
 '/creators/': {title:'Music creator campaigns and marketplace access | OrderSounds',description:'Create videos for OrderSounds music campaigns or return to your existing creator marketplace account. Find the right destination and participation terms.',label:'For creators'},
 '/privacy/': {title:'Privacy Policy — OrderSounds',description:'Read how OrderSounds handles information when you use its services.',label:'Privacy Policy'},
 '/terms/': {title:'Terms of Service — OrderSounds',description:'Read the terms that apply when you use OrderSounds and Desk.',label:'Terms of Service'},
 '/refund-policy/': {title:'Refund Policy — OrderSounds',description:'Read the published OrderSounds refund policy and how to request help.',label:'Refund Policy'},
 '/404/': {title:'Page not found — OrderSounds',description:'This address could not be found. Return to OrderSounds, explore Desk or get in touch.',label:'Page not found',noindex:true},
};

export function pageIdentity(path, overrides = {}) {
 const normalized = new URL(canonicalUrl(path)).pathname;
 const known = pages[normalized];
 const identity = {...overrides, ...known};
 if (!identity.title || !identity.description) throw new Error(`Missing SEO title/description for ${normalized}`);
 return {...identity,path:normalized,canonical:canonicalUrl(normalized),image:identity.image || `/social/${normalized.split('/').filter(Boolean).join('-')}.png`};
}

export function entityGraph(page, {name,assetOrigin,deskUrl,supportEmail}) {
 const id = fragment => canonicalUrl('/') + '#' + fragment;
 const organization = {'@type':'Organization','@id':id('organization'),name,url:canonicalUrl('/'),logo:{'@type':'ImageObject',url:new URL('/hero/ordersounds-logo.png',assetOrigin).href}};
 if (page.type === 'ContactPage') organization.email = supportEmail;
 const nodes = [organization,
  {'@type':'WebSite','@id':id('website'),name,url:canonicalUrl('/'),inLanguage:'en',publisher:{'@id':id('organization')}},
  {'@type':page.type || 'WebPage','@id':page.canonical+'#webpage',url:page.canonical,name:page.title,description:page.description,inLanguage:'en',isPartOf:{'@id':id('website')},about:{'@id':id('organization')},primaryImageOfPage:{'@type':'ImageObject',url:new URL(page.image,assetOrigin).href,width:1200,height:630}},
 ];
 if (page.entity === 'desk') {
  nodes.push({'@type':'WebApplication','@id':id('desk'),name:'Desk',url:canonicalUrl('/product/'),applicationCategory:'BusinessApplication',operatingSystem:'Web browser',description:'An AI music manager for independent artists and their teams. Career decisions, prepared materials and follow-through around the music.',publisher:{'@id':id('organization')}});
  nodes[2].about = {'@id':id('desk')};
 }
 if (page.entity === 'services') {
  nodes.push({'@type':'Service','@id':id('artist-services'),name:'OrderSounds artist services',url:canonicalUrl('/services/'),serviceType:'Artist management, music marketing and release rollouts',description:'Human management, marketing and rollout work, with responsibilities and costs agreed before delivery through Desk.',provider:{'@id':id('organization')}});
  nodes[2].mainEntity = {'@id':id('artist-services')};
 }
 if (page.type === 'AboutPage') {
  organization.founder = {'@id':id('founder')};
  nodes.push({'@type':'Person','@id':id('founder'),name:'Temitope Ologundudu'});
  nodes[2].mainEntity = {'@id':id('organization')};
 }
 return {'@context':'https://schema.org','@graph':nodes};
}

export const serializeJsonLd = value => JSON.stringify(value).replace(/</g,'\\u003c');
