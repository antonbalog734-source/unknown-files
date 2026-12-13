// Cache is scoped to this app so other GitHub Pages projects are not affected.
const C='uf-2.2:'+new URL(self.registration.scope).pathname;
const ROOT=new URL(self.registration.scope),INDEX=new URL('index.html',ROOT).href;
const F=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(F);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('uf-')&&k.endsWith(':'+ROOT.pathname)&&k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const url=new URL(u);url.search='';url.hash='';
 if(req.mode==='navigate'&&(url.href===ROOT.href||url.href===INDEX)){
   e.respondWith((async()=>{const c=await caches.open(C);return await c.match(INDEX)||await fetch(req)})());return;
 }
 if(F.includes(url.href)){e.respondWith((async()=>{const c=await caches.open(C);return await c.match(url.href)||await fetch(req)})())}
});
