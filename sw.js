/* VindeX · service worker: guarda la app para usarla sin conexión */
const VERSION = 'vindex-v6';
const ARCHIVOS = [
  './', './index.html', './manifest.json',
  './css/vindex.css', './css/app.css',
  './js/app.js', './js/store.js', './js/models.js', './js/util.js',
  './js/ui/comun.js', './js/ui/bienvenida.js', './js/ui/inicio.js', './js/ui/tareas.js',
  './js/ui/tarea-form.js', './js/ui/habitos.js', './js/ui/habito-form.js', './js/ui/eventos.js', './js/ui/evento-form.js', './js/ui/calendario.js', './js/avisos.js', './js/ui/ajustes.js', './js/ui/info.js', './js/ui/reportes.js', './js/ui/kitsune.js', './js/ui/petalos.js',
  './assets/kitsune/animo-1.webp', './assets/kitsune/animo-2.webp', './assets/kitsune/animo-3.webp', './assets/kitsune/animo-4.webp', './assets/kitsune/animo-5.webp', './assets/kitsune/animo-6.webp', './assets/kitsune/animo-7.webp', './assets/kitsune/animo-8.webp', './assets/kitsune/animo-9.webp', './assets/kitsune/cerezo-1.webp', './assets/kitsune/cerezo-2.webp', './assets/kitsune/cerezo-3.webp', './assets/kitsune/cerezo-4.webp', './assets/kitsune/cerezo-5.webp', './assets/kitsune/cerezo-6.webp', './assets/kitsune/cerezo-7.webp', './assets/kitsune/cerezo-8.webp', './assets/kitsune/cerezo-9.webp', './assets/kitsune/colas-1.webp', './assets/kitsune/colas-2.webp', './assets/kitsune/colas-3.webp', './assets/kitsune/colas-4.webp', './assets/kitsune/colas-5.webp', './assets/kitsune/colas-6.webp', './assets/kitsune/colas-7.webp', './assets/kitsune/colas-8.webp', './assets/kitsune/colas-9.webp', './assets/kitsune/despertar-1.webp', './assets/kitsune/despertar-2.webp', './assets/kitsune/despertar-3.webp', './assets/kitsune/despertar-4.webp', './assets/kitsune/despertar-5.webp', './assets/kitsune/despertar-6.webp', './assets/kitsune/despertar-7.webp', './assets/kitsune/despertar-8.webp', './assets/kitsune/despertar-9.webp', './assets/kitsune/dormido-4.webp', './assets/kitsune/dormido-5.webp',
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
