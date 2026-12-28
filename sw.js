const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','tartines.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open('be32').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.url.includes('/photos/')){const k=r.clone();caches.open('be32').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
