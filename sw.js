const prefix='GhorbanianRoad-'+self.registration.scope+'-',store=prefix+'7f43dfaf86';
const local=x=>new URL(x,self.registration.scope).href;
const paths=['index.html','app.webmanifest','192.png','512.png'].map(local);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(store);await c.addAll(paths);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==store)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return;
const u=new URL(e.request.url);u.search='';u.hash='';
const target=u.href===local('./')?paths[0]:u.href;
if(paths.includes(target))e.respondWith(caches.open(store).then(async c=>(await c.match(target))||fetch(e.request)));
});