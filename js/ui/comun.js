// Piezas de pantalla que se repiten.
import { esc, clave } from '../util.js';
import { estadoTarea, textoLimite } from '../models.js';
import * as store from '../store.js';

export const ICONO = {
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  atras: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  perfil: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6 8-6s7 1.8 8 6"/></svg>',
  mas: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  palomita: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  izq: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  der: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
};

/** Barra superior. Principal: menú + avatar. Secundaria: botón de regreso. */
export function barra(titulo, { atras } = {}) {
  const izq = atras
    ? `<button type="button" class="iconbtn" data-ir="${atras}" aria-label="Regresar">${ICONO.atras}</button>`
    : `<button type="button" class="iconbtn" data-act="menu" aria-label="Abrir menú">${ICONO.menu}</button>`;
  const der = atras
    ? '<div style="width:46px" aria-hidden="true"></div>'
    : `<button type="button" class="avatarbtn" data-ir="/ajustes" aria-label="Mi perfil y ajustes">${ICONO.perfil}</button>`;
  return `<header class="topbar">${izq}<h1 class="h1">${esc(titulo)}</h1>${der}</header>`;
}

/** Pétalos de adorno (ajuste "adornos"). */
export function petalos(activos) {
  if (!activos) return '';
  return `<div aria-hidden="true">
    <div class="petal" style="top:300px;right:16px;transform:rotate(30deg)"></div>
    <div class="petal" style="top:560px;left:14px;transform:rotate(-40deg)"></div>
    <div class="petal" style="top:760px;right:60px;transform:rotate(60deg)"></div>
  </div>`;
}

/** Una tarea en lista: casilla para completar, título que abre la edición e insignia de estado. */
export function itemTarea(t, hoy) {
  const e = estadoTarea(t, hoy);
  const clases = ['item'];
  if (e === 'vencida') clases.push('item-late');
  if (e === 'hecha') clases.push('done');
  const badge = {
    vencida: '<span class="badge badge-late">Vencida</span>',
    porVencer: '<span class="badge badge-soon">A vencer</span>',
    hecha: '<span class="badge badge-ok">Hecha</span>'
  }[e] || (t.prioridad === 'alta' ? '<span class="badge badge-imp">Alta</span>' : '');
  const prio = t.prioridad !== 'media' && e !== 'hecha' ? ` · Prioridad ${t.prioridad}` : '';
  return `<div class="${clases.join(' ')}">
    <button type="button" class="check${t.hecha ? ' on' : ''}" data-hecha="${esc(t.id)}" role="checkbox" aria-checked="${t.hecha}" aria-label="${t.hecha ? 'Marcar como pendiente' : 'Marcar como hecha'}: ${esc(t.titulo)}">${t.hecha ? ICONO.palomita : ''}</button>
    <button type="button" class="item-main" data-editar="${esc(t.id)}" aria-label="Editar tarea: ${esc(t.titulo)}">
      <div class="t">${esc(t.titulo)}</div>
      <div class="m">${esc(textoLimite(t, hoy))}${prio}</div>
    </button>
    ${badge}
  </div>`;
}

/** Enlaza la casilla y el título de las tareas dentro de un contenedor. */
export function enlazarTareas(raiz, ctx) {
  raiz.querySelectorAll('[data-hecha]').forEach((b) => {
    b.addEventListener('click', () => {
      const ok = store.actualizar((s) => {
        const t = s.tareas.find((x) => x.id === b.dataset.hecha);
        if (t) t.hecha = !t.hecha;
      });
      if (!ok) ctx.avisar('No se pudo guardar en este dispositivo.');
      ctx.repintar();
    });
  });
  raiz.querySelectorAll('[data-editar]').forEach((b) => {
    b.addEventListener('click', () => ctx.ir(`/tareas/editar/${b.dataset.editar}`));
  });
}

export const hoy = () => clave();
