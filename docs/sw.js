const V = 'talse-v10b';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts/geist-mono-latin.woff2', 'img/assuntos/corpo.webp', 'img/assuntos/cozinha.webp', 'img/assuntos/design.webp', 'img/assuntos/estudo.webp', 'img/assuntos/ia.webp', 'img/assuntos/musica.webp', 'img/assuntos/natureza.webp', 'img/assuntos/negocio.webp', 'img/assuntos/outros.webp', 'vendor/supabase.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    (r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache' }) : fetch(r)).then(res => { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html')))
  );
});
