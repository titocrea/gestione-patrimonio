// tiene una copia dell'app per usarla senza rete. A ogni nuova versione cambiare il numero in C. Tocca solo le cache mastro-*
const C='mastro-v2',FILES=['./','./manifest.webmanifest','./maialino-180.png','./maialino-192.png','./maialino-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mastro-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r).then(s=>{if(s.ok&&!s.redirected)c.put(r,s.clone());return s}).catch(()=>hit||Response.error());if(hit){e.waitUntil(net);return hit}return net}))});
