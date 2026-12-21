const C='tga-deutsch-v8',F=['./','index.html','inhalt.json','manifest.json?v=2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const netz=r=>fetch(r,{cache:'no-store'}).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'||/inhalt\.json|index\.html/.test(r.url))e.respondWith(netz(r).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||netz(r)))});
