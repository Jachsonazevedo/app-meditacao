/* Trilha do Triunfo - funcionamento sem internet.
   Ao publicar uma versão nova, troque o número em VERSAO. */
const VERSAO='trilha-v1-008', AUDIOS='trilha-audios';
const BASE=['./','index.html','css/app.css','js/base.js','js/som.js','js/app.js','manifest.webmanifest','icones/icone-192.png','icones/icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO&&k!==AUDIOS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/audio/')){ /* faixas: primeiro o que já está no celular */
  e.respondWith(caches.open(AUDIOS).then(c=>c.match(u.pathname).then(g=>g||fetch(u.pathname).then(res=>{if(res.status===200)c.put(u.pathname,res.clone());return res}))));return}
 /* telas e código: tenta a internet (pega atualização); sem internet, usa o que está guardado */
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.status===200){const cp=res.clone();caches.open(VERSAO).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(g=>g||caches.match('index.html'))))});
