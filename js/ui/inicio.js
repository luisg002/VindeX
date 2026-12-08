import { barra, petalos, itemTarea, enlazarTareas } from './comun.js';
import { esc, clave } from '../util.js';
import { agruparTareas, cumpleHoy } from '../models.js';

export function vista(ctx) {
  const e = ctx.estado;
  const hoy = clave();
  const g = agruparTareas(e.tareas, hoy);
  const urgentes = [...g.vencidas, ...g.porVencer.filter((t) => t.limite === hoy)];
  const proximas = g.porVencer.filter((t) => t.limite !== hoy);
  const sinDatos = e.tareas.length === 0;

  const felicitacion = cumpleHoy(e.perfil, hoy)
    ? `<section class="card card-pink"><div class="h2">¡Feliz cumpleaños, ${esc(e.perfil.nombre)}!</div><p class="body" style="margin:4px 0 0">Que tengas un gran día.</p></section>`
    : '';

  let tareas;
  if (sinDatos) {
    tareas = `<section class="card vacio">
      <div class="h2" style="margin-bottom:6px">Empieza por tu primera tarea</div>
      <p class="body muted" style="margin:0 0 12px">Aquí verás lo que vence hoy y lo que sigue.</p>
      <button type="button" class="btn btn-primary" data-ir="/tareas/nueva">${'Nueva tarea'}</button>
    </section>`;
  } else {
    tareas = `<h2 class="h2">Hoy y vencidas</h2>
      ${urgentes.length ? urgentes.map((t) => itemTarea(t, hoy)).join('') : '<p class="body muted" style="margin:0">Nada urgente por ahora.</p>'}
      ${proximas.length ? `<h2 class="h2">Lo que sigue</h2>${proximas.map((t) => itemTarea(t, hoy)).join('')}` : ''}`;
  }

  return {
    titulo: 'Inicio',
    html: `${petalos(e.perfil.ajustes.adornos)}
      ${barra('Hola, ' + e.perfil.nombre)}
      ${felicitacion}
      ${tareas}
      <section class="card card-soft"><div class="label-up" style="margin-bottom:4px">Próximamente</div>
        <p class="body" style="margin:0">Aquí también aparecerán tus eventos y tus hábitos pendientes.</p></section>`,
    montar(raiz) {
      enlazarTareas(raiz, ctx);
    }
  };
}
