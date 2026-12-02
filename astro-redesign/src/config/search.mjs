/** Search identity is deliberately independent of the host serving a preview. */
export const canonicalOrigin = 'https://ordersounds.com';

export function resolveSearchEnvironment(env = {}) {
 const configured = new URL(env.PUBLIC_SITE_URL || canonicalOrigin);
 if (configured.origin !== canonicalOrigin || configured.pathname !== '/' || configured.search || configured.hash || configured.username || configured.password) {
  throw new Error('PUBLIC_SITE_URL must be https://ordersounds.com/; previews must retain the production canonical identity.');
 }
 let deployment;
 try { deployment = new URL(env.PUBLIC_DEPLOY_URL || env.DEPLOY_PRIME_URL || env.URL || 'http://localhost'); } catch { deployment = new URL('http://localhost'); }
 const previewContext = (env.CONTEXT && env.CONTEXT !== 'production') || (env.VERCEL_ENV && env.VERCEL_ENV !== 'production') || (env.CF_PAGES && env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== 'main');
 const contradictoryHost = ['PUBLIC_DEPLOY_URL','DEPLOY_PRIME_URL','URL'].some(key=>{
  if(!env[key])return false;
  try { const url=new URL(env[key]);return url.href!==canonicalOrigin+'/' || Boolean(url.username||url.password); } catch {return true;}
 });
 const indexable = env.PUBLIC_SEARCH_INDEXABLE === 'true' && deployment.origin === canonicalOrigin && !previewContext && !contradictoryHost;
 return {indexable, deploymentOrigin: deployment.origin, canonicalOrigin};
}

export function canonicalUrl(path = '/') {
 if (!path.startsWith('/') || path.startsWith('//')) throw new Error('A canonical path must be site-relative.');
 const url = new URL(path, canonicalOrigin);
 url.search = ''; url.hash = '';
 if (url.pathname !== '/' && !url.pathname.endsWith('/') && !url.pathname.split('/').at(-1).includes('.')) url.pathname += '/';
 return url.href;
}

// Server/build configuration only: non-PUBLIC hosting context variables are not
// exposed through Vite's import.meta.env, so read those from the Node environment.
export const searchEnvironment = resolveSearchEnvironment({...process.env,...import.meta.env});
