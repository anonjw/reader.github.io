const C='reader-1798650714551',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','llms.txt'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('reader-')&&n!==C).map(n=>caches.delete(n)))));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
