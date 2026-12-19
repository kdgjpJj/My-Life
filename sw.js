/* Keep VERSION synchronized with version.json and app.js. */
const VERSION='1.4.5';
const PREFIX='my-life-'+self.registration.scope+'-';
const CACHE=PREFIX+VERSION+'-dialogue-r1';
const ASSETS=['./','./index.html','./style.css','./app.js','./ai-worker.js','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.all(ASSETS.map(asset=>cache.add(new Request(asset,{cache:'reload'}))));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(url.pathname.endsWith('/version.json')||url.pathname.endsWith('/sw.js'))return;
 if(request.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match('./index.html'))||fetch(request);})());return;}
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(request,{ignoreSearch:true}))||fetch(request);})());
});
