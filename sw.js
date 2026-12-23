const K='damarla-v60',F=['./','index.html','app.css?v=63','core.js?v=63','ventas.js?v=63','gestion.js?v=63','ayuda.js?v=63','mant.js?v=63','manifest.webmanifest','icon-192.png','favicon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(K).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={t:'Damarla',b:e.data?e.data.text():''}}
 const U=d.k==='pedido',o={body:d.b||'',data:{u:d.u||'#/hoy'},icon:'icon-192.png',badge:'favicon.png',tag:U?'pedido-'+Date.now():(d.tag||undefined),renotify:U};
 if(!U){o.vibrate=[120]}
 if(U){o.requireInteraction=true;o.vibrate=[600,200,600,200,900,200,900,200,1200];o.silent=false}
 e.waitUntil(Promise.all([self.registration.showNotification((U?'🔔 ':'')+(d.t||'Damarla'),o),self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.forEach(c=>c.postMessage({push:d})))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.u)||'#/hoy';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c){c.navigate&&c.navigate(self.registration.scope+u).catch(()=>{});return c.focus()}}return self.clients.openWindow(self.registration.scope+u)}))});
