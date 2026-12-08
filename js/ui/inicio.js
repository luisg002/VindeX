import { barra, petalos, itemTarea, enlazarTareas } from './comun.js';
import { esc, clave, ahoraClave } from '../util.js';
import { itemEvento } from './eventos.js';
import { tarjetaInicio, montarInicio, nombreKitsune, kitsuneActivo } from './kitsune.js';
import { agruparTareas, estadoKitsune, cumpleHoy, estadoEvento, ordenarEventos, habitosDeHoy, cumplidoEn, rachaEnPeligro, textoRacha, avanceHoy } from '../models.js';

export function vista(ctx) {
  const e = ctx.estado;
  const hoy = clave();
  const g = agruparTareas(e.tareas, hoy);
  const urgentes = [...g.vencidas, ...g.porVencer.filter((t) => t.limite === hoy)];
  const proximas = g.porVencer.filter((t) => t.limite !== hoy);
  const ahora = ahoraClave();
  const eventosProx = ordenarEventos(e.eventos).filter((x) => estadoEvento(x, ahora) === 'pronto');
  const sinDatos = e.tareas.length === 0 && e.habitos.length === 0 && e.eventos.length === 0;
  const pendientesH = habitosDeHoy(e.habitos, hoy).filter((h) => !cumplidoEn(h, hoy));
  const av = avanceHoy(e.habitos, hoy);

  const felicitacion = cumpleHoy(e.perfil, hoy)
    ? `<section class="card card-pink"><div class="h2">¡Feliz cumpleaños, ${esc(e.perfil.nombre)}!</div><p class="body" style="margin:4px 0 0">Que tengas un gran día.</p></section>`
    : '';

  let tareas;
  if (sinDatos) {
    tareas = `<section class="card vacio">
      <div class="h2" style="margin-bottom:6px">Empieza con tu primera tarea, evento o hábito</div>
      <p class="body muted" style="margin:0 0 12px">Aquí verás lo que vence hoy y lo que sigue.</p>
      <div class="col" style="gap:8px"><button type="button" class="btn btn-primary" data-ir="/tareas/nueva">Nueva tarea</button>
      <button type="button" class="btn btn-secondary" data-ir="/eventos/nuevo">Nuevo evento</button>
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
      ${kitsuneActivo(e.perfil) ? tarjetaInicio(estadoKitsune(e, hoy), nombreKitsune(e.perfil)) : ''}
      ${tareas}
      ${eventosProx.length ? `<h2 class="h2">Eventos próximos</h2>${eventosProx.map((x) => itemEvento(x, ahora)).join('')}` : ''}
      ${habitos}`,
    montar(raiz) {
      if (kitsuneActivo(e.perfil)) montarInicio(raiz, estadoKitsune(e, hoy), nombreKitsune(e.perfil));
      enlazarTareas(raiz, ctx);
      raiz.querySelectorAll('[data-editar-evento]').forEach((b) => b.addEventListener('click', () => ctx.ir(`/eventos/editar/${b.dataset.editarEvento}`)));
    }
  };
}
