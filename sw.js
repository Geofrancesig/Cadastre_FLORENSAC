/* Seule l’application est conservée ici. Pas de téléchargement massif de tuiles. */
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
      const response=await fetch(event.request,{signal:AbortSignal.timeout(4500)});
      if(response.ok&&response.headers.get('content-type')?.includes('text/html')){
        await cache.put(page,response.clone()).catch(()=>{});return response;
      }
    }catch{}
    return await cache.match(page)||Response.error();
  })());
});
