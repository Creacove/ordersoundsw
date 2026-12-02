/** Shared identity and migration routes for the new marketing pages. */
import {searchEnvironment} from './search.mjs';
export const site={
 name:'OrderSounds',
 title:'OrderSounds — Your music manager in Desk',
 description:'Your AI music manager, with OrderSounds services for management, marketing and rollouts. Turn conversations into plans, prepared materials and clear next steps.',
 origin:new URL(import.meta.env.PUBLIC_SITE_URL || 'https://ordersounds.com/'),
 assetOrigin:new URL(import.meta.env.PUBLIC_ASSET_URL || (searchEnvironment.indexable ? 'https://ordersounds.com/' : 'https://ordersounds-hero-preview.netlify.app/')),
 deskUrl:import.meta.env.PUBLIC_DESK_URL || 'https://desk.ordersounds.com/',
 campaignsUrl:'https://campaigns.ordersounds.com/',
 campaignArtistsUrl:'https://campaigns.ordersounds.com/?view=artists',
 campaignCreatorsUrl:'https://campaigns.ordersounds.com/?view=creators',
 marketplaceUrl:'https://app.ordersounds.com/',
 supportEmail:'ordersoundsapp@gmail.com',
};
export const mainNavigation=[
 {label:'Desk',href:'/product/'},
 {label:'Work with us',href:'/services/'},
 {label:'Campaigns',href:site.campaignArtistsUrl},
 {label:'About',href:'/about/'},
 {label:'Desk pricing',href:'/pricing/'},
];
