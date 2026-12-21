/* Cache de l'appli pour un usage hors ligne. Les vidéos passent directement par le réseau (lecture par morceaux sur iPhone). */
const C='goat-ia-v3';
const A=['./','./index.html','./css/app.css?v=3','./js/app.js?v=3','./js/data/curriculum.js?v=3','./js/data/m1.js?v=3','./js/data/exam-aif.js?v=3','./manifest.webmanifest','./icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||/\.(mp4|vtt)$/.test(u.pathname)||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:false}).then(m=>m||caches.match(e.request,{ignoreSearch:true})).then(m=>m||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
