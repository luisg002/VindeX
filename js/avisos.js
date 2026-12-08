// Avisos (RF-03): se revisan mientras la app está abierta. Con la app cerrada no están garantizados (ver análisis, sección 8).
import * as store from './store.js';
import { ahoraClave } from './util.js';
import { avisosPendientes } from './models.js';

const INTERVALO = 30000;
let avisar = () => {};

export const permisoNotificaciones = () => ('Notification' in window ? Notification.permission : 'no-disponible');

/** Pide permiso para notificaciones (solo si el usuario lo activó y no se ha decidido). */
export async function pedirPermiso() {
  if (!('Notification' in window) || Notification.permission !== 'default') return permisoNotificaciones();
  if (!store.obtener().perfil.ajustes.avisos) return permisoNotificaciones();
  try { return await Notification.requestPermission(); } catch { return permisoNotificaciones(); }
}

async function notificar(a) {
  if (permisoNotificaciones() === 'granted') {
    try {
      const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
      if (reg && reg.showNotification) { await reg.showNotification(a.titulo, { body: a.texto, icon: 'icons/icon-192.png', tag: a.clave }); return; }
      new Notification(a.titulo, { body: a.texto, icon: 'icons/icon-192.png', tag: a.clave });
      return;
    } catch { /* si falla, queda el aviso dentro de la app */ }
  }
}

/** Revisa y muestra los avisos que tocan. Devuelve cuántos mostró. */
export function revisar(ahora = ahoraClave()) {
  const e = store.obtener();
  const pend = avisosPendientes(e, ahora, e.avisosDados || []);
  if (!pend.length) return 0;
  store.actualizar((s) => { s.avisosDados = [...(s.avisosDados || []), ...pend.map((a) => a.clave)].slice(-300); });
  pend.forEach((a, i) => {
    notificar(a);
    if (i === 0) avisar(`${a.titulo}: ${a.texto}${pend.length > 1 ? ` (+${pend.length - 1} más)` : ''}`);
  });
  return pend.length;
}

export function iniciar(fnAvisar) {
  avisar = fnAvisar;
  revisar();
  setInterval(revisar, INTERVALO);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisar(); });
}
