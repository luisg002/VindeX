import { barra, petalos, itemTarea, enlazarTareas } from './comun.js';
import { esc, clave } from '../util.js';
import { agruparTareas, cumpleHoy, habitosDeHoy, cumplidoEn, rachaEnPeligro, textoRacha, avanceHoy } from '../models.js';

export function vista(ctx) {
  const e = ctx.estado;
  const hoy = clave();
  const g = agruparTareas(e.tareas, hoy);
  const urgentes = [...g.vencidas, ...g.porVencer.filter((t) => t.limite === hoy)];
  const proximas = g.porVencer.filter((t) => t.limite !== hoy);
  const sinDatos = e.tareas.length === 0 && e.habitos.length === 0;
  const pendientesH = habitosDeHoy(e.habitos, hoy).filter((h) => !cumplidoEn(h, hoy));
  const av = avanceHoy(e.habitos, hoy);

  const felicitacion = cumpleHoy(e.perfil, hoy)
    ? `<section class="card card-pink"><div class="h2">¡Feliz cumpleaños, ${esc(e.perfil.nombre)}!</div><p class="body" style="margin:4px 0 0">Que tengas un gran día.</p></section>`
    : '';

  let tareas;
  if (sinDatos) {
    tareas = `<section class="card vacio">
      <div class="h2" style="margin-bottom:6px">Empieza por tu primera tarea o hábito</div>
      <p class="body muted" style="margin:0 0 12px">Aquí verás lo que vence hoy y lo que sigue.</p>
      <div class="grid2"><button type="button" class="btn btn-primary" data-ir="/tareas/nueva">Nueva tarea</button>
      <button type="button" class="btn btn-secondary" data-ir="/habitos/agregar">Nuevo hábito</button></div>
    </section>`;
  } else {
    tareas = `<h2 class="h2">Hoy y vencidas</h2>
      ${urgentes.length ? urgentes.map((t) => itemTarea(t, hoy)).join('') : '<p class="body muted" style="margin:0">Nada urgente por ahora.</p>'}
      ${proximas.length ? `<h2 class="h2">Lo que sigue</h2>${proximas.map((t) => itemTarea(t, hoy)).join('')}` : ''}`;
  }

  let habitos = '';
  if (e.habitos.length) {
    const peligro = pendientesH.filter((h) => rachaEnPeligro(h, hoy));
    habitos = `<div class="row between"><h2 class="h2">Hábitos de hoy</h2><span class="small muted">${av.hechos} de ${av.total}</span></div>
      ${peligro.map((h) => `<button type="button" class="item" data-ir="/habitos" style="width:100%;text-align:left;cursor:pointer;color:var(--ink);font-family:inherit;border-color:var(--soon-line);background:var(--soon-bg)">
        <span class="grow"><span class="t" style="display:block">${esc(h.nombre)}</span><span class="m" style="display:block;color:var(--soon-text)">${esc(textoRacha(h, hoy))} · ¡no la pierdas!</span></span>
        <span class="badge badge-soon">En peligro</span></button>`).join('')}
      ${pendientesH.length > peligro.length ? `<p class="body" style="margin:0">Te faltan ${pendientesH.length - peligro.length} ${pendientesH.length - peligro.length === 1 ? 'hábito' : 'hábitos'} más. <a href="#/habitos">Ver hábitos</a></p>` : ''}
      ${!pendientesH.length ? '<p class="body muted" style="margin:0">¡Todo al día por hoy!</p>' : ''}`;
  }

  return {
    titulo: 'Inicio',
    html: `${petalos(e.perfil.ajustes.adornos)}
      ${barra('Hola, ' + e.perfil.nombre)}
      ${felicitacion}
      ${tareas}
      ${habitos}
      <section class="card card-soft"><div class="label-up" style="margin-bottom:4px">Próximamente</div>
        <p class="body" style="margin:0">Aquí también aparecerán tus eventos.</p></section>`,
    montar(raiz) {
      enlazarTareas(raiz, ctx);
    }
  };
}
