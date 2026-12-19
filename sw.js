const V='lager-v3',ZX='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
const FILES=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);await c.addAll(FILES);
  try{await c.add(new Request(ZX,{mode:'cors'}))}catch(x){}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==V)await caches.delete(k);
  await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{
    if(n.ok&&new URL(e.request.url).origin===location.origin){const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return n}).catch(()=>caches.match('index.html'))))});
