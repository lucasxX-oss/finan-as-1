// Guarda o app no aparelho. Ao publicar uma atualização, troque o número da versão.
const VERSAO='financas-v1';
const ARQUIVOS=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('financas-')&&n!==VERSAO).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSAO).then(async c=>{
    const salvo=await c.match(e.request,{ignoreSearch:true});
    if(salvo)return salvo;
    try{return await fetch(e.request)}
    catch(err){if(e.request.mode==='navigate')return c.match('index.html');throw err}
  }));
});
