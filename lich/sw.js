// Giữ cả app trên máy để mở khi không có mạng. Đổi phiên bản là tải lại toàn bộ, lần mở sau dùng bản mới.
const DAU='lich-vo:'+self.registration.scope+':',BAN=DAU+'1649330f47a7',TEP=["./", "abril.woff2", "be-latin-400.woff2", "be-latin-500.woff2", "be-latin-600.woff2", "be-latin-700.woff2", "be-vietnamese-400.woff2", "be-vietnamese-500.woff2", "be-vietnamese-600.woff2", "be-vietnamese-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "phong.css"];
self.addEventListener('install',e=>e.waitUntil(caches.open(BAN).then(c=>c.addAll(TEP.map(t=>new Request(t,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(DAU)&&x!==BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(BAN).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
