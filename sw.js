/* L’application est conservée ici. Pas de téléchargement massif de tuiles. */
const root=new URL(self.registration.scope);
const key='gf45-shell-3:'+root.pathname;
const page=new URL('index.html',root).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const response=await fetch(page,{cache:'reload'});
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))throw Error('Application indisponible');
  await (await caches.open(key)).put(page,response);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.mode!=='navigate'||u.origin!==root.origin||![root.pathname,new URL(page).pathname].includes(u.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(key);
    try{
      const response=await fetch(event.request,{cache:'no-cache',signal:AbortSignal.timeout(4500)});
      if(response.ok&&response.headers.get('content-type')?.includes('text/html')){
        await cache.put(page,response.clone()).catch(()=>{});return response;
      }
    }catch{}
    return await cache.match(page)||Response.error();
  })());
});

// Les deux cadastres conservent la même copie des seuls fichiers de présentation.
const identityRoot=new URL('/Geofrancesig/',root);
const sharedKey='geofrancesig-identite-v1';
const resources=new Map([
  ['presentation.pdf','application/pdf'], ['identite.js','javascript'],
  ['assets/geofrancesig.png','image/png'],['assets/logo-rotation.gif','image/gif']
].map(([path,type])=>[new URL(path,identityRoot).href,type]));
async function refresh(url){
  const res=await fetch(url,{cache:'no-cache',signal:AbortSignal.timeout(25000)});
  if(res.status!==200 || !res.headers.get('content-type')?.includes(resources.get(url))) throw Error('Ressource indisponible');
  try{await (await caches.open(sharedKey)).put(url,res.clone())}catch{}
  return res;
}
function updateBrand(){
  return Promise.allSettled([...resources.keys()].map(refresh));
}
self.addEventListener('activate',event=>event.waitUntil(updateBrand()));
self.addEventListener('message',event=>{
  if(event.data==='actualiser-presentation')event.waitUntil(updateBrand());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!resources.has(req.url))return;
  event.respondWith((async()=>{
    try{return await refresh(req.url)}
    catch{
      const cached=await caches.match(req.url,{cacheName:sharedKey});
      if(cached)return cached;
      if(req.mode==='navigate')return new Response('Présentation indisponible hors connexion. Ouvrez-la une fois avec Internet.',{status:503,headers:{'Content-Type':'text/plain; charset=UTF-8'}});
      return Response.error();
    }
  })());
});
