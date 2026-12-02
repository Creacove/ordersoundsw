import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveSearchEnvironment, canonicalUrl} from '../src/config/search.mjs';

test('local and preview builds fail closed for indexing',()=>{
 assert.equal(resolveSearchEnvironment({}).indexable,false);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds-hero-preview.netlify.app'}).indexable,false);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds.com',CONTEXT:'deploy-preview'}).indexable,false);
});
test('production requires explicit opt in and the canonical HTTPS host',()=>{
 assert.equal(resolveSearchEnvironment({PUBLIC_DEPLOY_URL:'https://ordersounds.com'}).indexable,false);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds.com'}).indexable,true);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'http://ordersounds.com'}).indexable,false);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds.com.evil.test'}).indexable,false);
 assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds.com',DEPLOY_PRIME_URL:'https://branch--preview.netlify.app',CONTEXT:'branch-deploy'}).indexable,false);
 for(const conflict of [{VERCEL_ENV:'preview'},{CF_PAGES:'1',CF_PAGES_BRANCH:'feature'},{DEPLOY_PRIME_URL:'https://preview.netlify.app'},{URL:'https://preview.netlify.app'}])assert.equal(resolveSearchEnvironment({PUBLIC_SEARCH_INDEXABLE:'true',PUBLIC_DEPLOY_URL:'https://ordersounds.com',...conflict}).indexable,false);
});
test('canonicals retain the preferred origin and normalize paths',()=>{
 assert.equal(canonicalUrl('/product?from=ad#work'),'https://ordersounds.com/product/');
 assert.equal(canonicalUrl('/'),'https://ordersounds.com/');
 assert.throws(()=>canonicalUrl('https://evil.test/'));
 assert.throws(()=>resolveSearchEnvironment({PUBLIC_SITE_URL:'https://preview.netlify.app'}));
});
