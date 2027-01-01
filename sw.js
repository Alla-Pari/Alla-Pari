// Con internet usa sempre l'ultima versione pubblicata; senza, quella salvata sul telefono.
const C = 'allapari', F = ['./', 'manifest.json', 'icona-180.png', 'icona-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const key = r.mode === 'navigate' ? './' : r;
  const net = fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : r).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put(key, y)); } return x; });
  e.respondWith(caches.match(key).then(old => old ? Promise.race([net.then(x => x.ok ? x : old), new Promise(k => setTimeout(() => k(old), 4000))]).catch(() => old) : net));
  e.waitUntil(net.catch(() => { }));
});
