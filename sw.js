// Primero red; si no hay internet, usa la copia guardada
self.addEventListener('install', e => e.waitUntil(
  caches.open('v1').then(c => c.addAll(['./', 'index.html', 'manifest.json', 'icono-192.png']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    caches.open('v1').then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
