/* 通信が切れてもアプリを開けるように、画面の部品を保存する。地図の絵は保存しない。 */
const CACHE='tabi-shell-v22';
const SHELL=['./','index.html','styles.css','app.js','vendor/leaflet.js','vendor/leaflet.css','manifest.webmanifest','icon-192.png','icon-180.png','jp/','jp/index.html','jp/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return; /* 地図や検索は、そのまま通信に任せる */
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match(u.pathname.includes('/jp/')?'jp/index.html':'index.html'))));
});
