// Pétalos que caen de fondo (ajuste "adornos") y lluvia extra al celebrar.
let capa = null;

function crear(rapido) {
  const p = document.createElement('div');
  p.className = 'petal';
  const t = 8 + Math.random() * 10;
  p.style.width = `${t}px`;
  p.style.height = `${t * 0.8}px`;
  p.style.left = `${Math.random() * 100}%`;
  p.style.setProperty('--dx', `${Math.random() * 160 - 80}px`);
  p.style.animationDuration = `${rapido ? 3 + Math.random() * 2 : 9 + Math.random() * 8}s`;
  p.style.animationDelay = `${rapido ? Math.random() * 0.6 : -Math.random() * 14}s`;
  capa.appendChild(p);
  if (rapido) setTimeout(() => p.remove(), 6500);
}

/** Enciende o apaga los pétalos de fondo. */
export function sincronizar(activos) {
  if (!activos) { if (capa) { capa.remove(); capa = null; } return; }
  if (capa) return;
  capa = document.createElement('div');
  capa.id = 'petalos';
  capa.setAttribute('aria-hidden', 'true');
  document.body.appendChild(capa);
  for (let i = 0; i < 14; i++) crear(false);
}

/** Lluvia rápida de pétalos para celebrar (solo si los adornos están activos). */
export function lluvia() {
  if (!capa) return;
  for (let i = 0; i < 14; i++) crear(true);
}
