/* Galgal: funciona sin internet y se actualiza cuando hay conexión */
const C='ruleta-v4';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png',
 ...[400,500,700].map(w=>`./fuente/rubik-latin-${w}-normal.woff2`),...Array.from({length:19},(_,i)=>`./piano/${30+i*3}.mp3`),
 ...Array.from({length:12},(_,i)=>`./bajo/${28+i}.mp3`),
 ...['k','k2','s','s2','g','x','h','h2','o','p','r','r2','c','t','f'].map(n=>`./bateria/${n}.mp3`)];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ruleta-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(/\.(mp3|woff2|png)$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
 e.respondWith(fetch(r).then(s=>{if(s.ok){const c=s.clone();caches.open(C).then(k=>k.put(r,c))}return s}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
