import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyDestination,referralCategory,publicSourcePath} from '../src/config/measurement.mjs';
test('only indexable canonical paths enter the optional event payload',()=>{
 assert.equal(publicSourcePath('https://ordersounds.com/services/','index, follow'),'/services/');
 assert.equal(publicSourcePath('https://ordersounds.com/404/','noindex, follow'),null);
 assert.equal(publicSourcePath('https://ordersounds.com/?email=private'),null);
 assert.equal(publicSourcePath('https://preview.netlify.app/'),null);
});
test('only recognized public buying routes emit an intent category',()=>{
 assert.equal(classifyDestination('https://desk.ordersounds.com/?email=private'),'desk_outbound');
 assert.equal(classifyDestination('https://campaigns.ordersounds.com/?view=creators'),'campaign_creators_outbound');
 assert.equal(classifyDestination('/contact/?interest=services'),'services_contact_intent');
 assert.equal(classifyDestination('https://campaigns.ordersounds.com.evil.test/'),null);
 assert.equal(classifyDestination('mailto:private@example.com'),null);
 assert.equal(classifyDestination('/privacy/'),null);
 assert.equal(classifyDestination('https://campaigns.ordersounds.com/?view=terms'),null);
});
test('referral categorization discards paths, queries and private data',()=>{
 assert.equal(referralCategory('https://chatgpt.com/c/private?token=secret'),'ai_referral');
 assert.equal(referralCategory('https://www.google.com/search?q=private'),'search_referral');
 assert.equal(referralCategory('https://desk.ordersounds.com/private'),'ordersounds_referral');
 assert.equal(referralCategory(''),'direct_or_unavailable');
 assert.equal(referralCategory('https://chatgpt.com.evil.test'),'other_referral');
});
