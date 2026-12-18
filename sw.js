const C='student-v5',F=['./','index.html','calc.js','coach.js','simulator.html','icon.png','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// Online: fetch the newest copy. Offline: use the saved one.
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}))));
