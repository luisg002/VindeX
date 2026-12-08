/* VindeX · service worker: guarda la app para usarla sin conexión */
const VERSION = 'vindex-v5';
const ARCHIVOS = [
  './', './index.html', './manifest.json',
  './css/vindex.css', './css/app.css',
  './js/app.js', './js/store.js', './js/models.js', './js/util.js',
  './js/ui/comun.js', './js/ui/bienvenida.js', './js/ui/inicio.js', './js/ui/tareas.js',
  './js/ui/tarea-form.js', './js/ui/habitos.js', './js/ui/habito-form.js', './js/ui/eventos.js', './js/ui/evento-form.js', './js/ui/calendario.js', './js/avisos.js', './js/ui/ajustes.js', './js/ui/info.js', './js/ui/reportes.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const mismoOrigen = url.origin === self.location.origin;
  const fuente = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!mismoOrigen && !fuente) return;
  e.respondWith(
    caches.match(e.request).then((guardado) => {
      const red = fetch(e.request).then((r) => {
        if (r && (r.ok || r.type === 'opaque')) {
          const copia = r.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copia));
        }
        return r;
      }).catch(() => guardado || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined));
      return guardado || red;
    })
  );
});
