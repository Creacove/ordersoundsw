import test from 'node:test';
import assert from 'node:assert/strict';
import {pageIdentity,entityGraph,serializeJsonLd,pages} from '../src/config/seo.mjs';
const site={name:'OrderSounds',assetOrigin:'https://ordersounds.com',supportEmail:'ordersoundsapp@gmail.com'};
test('page identities are unique and descriptive',()=>{
 assert.equal(new Set(Object.values(pages).map(p=>p.title)).size,Object.keys(pages).length);
 assert.equal(pageIdentity('/product/?utm_source=x').canonical,'https://ordersounds.com/product/');
 assert.throws(()=>pageIdentity('/new/'));
 assert.equal(pageIdentity('/new/',{title:'A real guide',description:'A useful explanation.',image:'/social/guide.png'}).title,'A real guide');
});
test('JSON-LD cannot close its script and round trips actual text',()=>{
 const data={name:'</script><script>alert(1)</script>'};
 assert.ok(!serializeJsonLd(data).includes('<'));
 assert.deepEqual(JSON.parse(serializeJsonLd(data)),data);
});
test('product/service entities keep stable identities without invented offers or ratings',()=>{
 const product=entityGraph(pageIdentity('/product/'),site);
 assert.equal(product['@graph'].find(n=>n['@type']==='WebApplication')['@id'],'https://ordersounds.com/#desk');
 const service=entityGraph(pageIdentity('/services/'),site);
 assert.ok(service['@graph'].find(n=>n['@type']==='Service'));
 assert.ok(!/aggregateRating|offers|price|sameAs/.test(JSON.stringify(product)));
 assert.equal(entityGraph(pageIdentity('/about/'),site)['@graph'].find(n=>n['@type']==='Person').name,'Temitope Ologundudu');
});
