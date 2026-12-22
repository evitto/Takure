/* Offline copy of the app. Network first, so an update shows on the next load; the copy is used only when the network fails.
   Add new app files to FILES, and change CACHE when a file is removed or renamed */
const CACHE='takure-v1';
const FILES=['./','index.html','takure-animate.html','takure-movie-maker.html','takure-core.js','takure-replay.js','takure-theme.js','takure-core.css','takure-paint.html','takure-paint.css','takure-paint.js','takure-paint-brush.js','takure-paint-tools.js','takure-paint-fx.js','takure-paint-io.js','brushes/brushes.js','pwa.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
/* other sites on the same domain share the cache storage: only remove Takure's own old copies */
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('takure-')&&n!=CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.status==200){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
