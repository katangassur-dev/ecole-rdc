const C="ecole-v2", F=["app-ecole.html","icone-ecole-192.png","logo-ecole.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
/* Réseau d'abord ; la copie locale ne sert que pour l'écran d'accueil hors connexion */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!F.some(f=>new URL(e.request.url).pathname.endsWith("/"+f)))return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
