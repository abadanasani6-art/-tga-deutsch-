const C='tga-deutsch-v5',F=['./','index.html','inhalt.json','manifest.json?v=2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const netz=r=>fetch(r,{cache:'no-store'}).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(/inhalt\.json/.test(e.request.url))e.respondWith(netz(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));
 else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||netz(e.request)))});
