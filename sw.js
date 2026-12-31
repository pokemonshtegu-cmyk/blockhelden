// Blockhelden – Offline-Speicher: holt immer zuerst die neueste Version, ohne Internet die gespeicherte.
const C='blockhelden-v13.1'; // Zahl = Version des Spiels (das Spiel vergleicht sie und meldet „Neue Version“)
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/sw.js'))return;
 // Die Spiel-Seite selbst immer frisch beim Server nachfragen (sonst zeigt der Browser bis zu 10 Minuten die alte)
 const page=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
 e.respondWith(fetch(page?new Request(u.href,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
