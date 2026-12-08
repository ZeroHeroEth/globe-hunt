// Globe Hunt offline cache. Bump VERSION whenever any file changes.
const VERSION='globe-hunt-v1';
const FILES=['./','index.html','data.json','flags.json','manifest.webmanifest','lib/d3-array.min.js','lib/d3-geo.min.js','lib/topojson-client.min.js',
 'fonts/baloo-2-latin-500-normal.woff2','fonts/baloo-2-latin-700-normal.woff2','fonts/baloo-2-latin-800-normal.woff2','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match('index.html'))))});
