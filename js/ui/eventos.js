import { barra, petalos, ICONO } from './comun.js';
import { MESES, ahoraClave, esc, partes } from '../util.js';
import { estadoEvento, ordenarEventos, marcasEventos, textoFecha } from '../models.js';
import { tarjetaMini, montarMini, nombreKitsune, kitsuneActivo } from './kitsune.js';
import { htmlCalendario, enlazarCalendario } from './calendario.js';

const vista_ = { a: null, m: null, sel: null };

function miniEventos(proximos, ahora, nombre) {
  const pronto = proximos.filter((x) => estadoEvento(x, ahora) === 'pronto').length;
  if (pronto) return tarjetaMini('atento', nombre, `${pronto === 1 ? 'Tienes 1 evento' : `Tienes ${pronto} eventos`} en los próximos 2 días. ¡Prepárate!`);
  if (proximos.length) return tarjetaMini('contento', nombre, 'Todo tranquilo: tus eventos están lejos todavía.');
  return tarjetaMini('dormido', nombre, 'No hay eventos por ahora. Aprovecho para descansar.');
}

export function itemEvento(ev, ahora) {
  const e = estadoEvento(ev, ahora);
  const hoy = ahora.slice(0, 10);
  const hora = ev.inicio.slice(11) + (ev.fin ? ` – ${ev.fin.slice(11)}` : '');
  const finOtroDia = ev.fin && ev.fin.slice(0, 10) !== ev.inicio.slice(0, 10) ? ` (hasta ${textoFecha(ev.fin.slice(0, 10), hoy).toLowerCase()})` : '';
  const badge = e === 'pasado' ? '<span class="badge badge-ok">Pasó</span>'
    : ev.importante ? '<span class="badge badge-imp">Importante</span>'
    : e === 'pronto' ? '<span class="badge badge-soon">Pronto</span>' : '';
  const estilo = ev.importante && e !== 'pasado' ? ' style="border-color:var(--rosa-400);background:var(--rosa-200)"' : e === 'pasado' ? ' style="opacity:.75"' : '';
  return `<div class="item"${estilo}>
    <button type="button" class="item-main" data-editar-evento="${esc(ev.id)}" aria-label="Editar evento: ${esc(ev.titulo)}">
      <div class="t">${esc(ev.titulo)}</div>
      <div class="m"${ev.importante && e !== 'pasado' ? ' style="color:var(--ink)"' : ''}>${esc(textoFecha(ev.inicio.slice(0, 10), hoy))} · ${esc(hora)}${esc(finOtroDia)}${ev.lugar ? ' · ' + esc(ev.lugar) : ''}</div>
    </button>${badge}</div>`;
}

export function vista(ctx) {
  const e = ctx.estado;
  const ahora = ahoraClave();
  const hoy = ahora.slice(0, 10);
  const h = partes(hoy);
  if (vista_.a === null) { vista_.a = h.a; vista_.m = h.m; }
  const todos = ordenarEventos(e.eventos);
  const proximos = todos.filter((x) => estadoEvento(x, ahora) !== 'pasado');
  const pasados = todos.filter((x) => estadoEvento(x, ahora) === 'pasado').reverse();

  let cuerpo;
  if (vista_.sel) {
    const delDia = todos.filter((x) => x.inicio.startsWith(vista_.sel));
    const s = partes(vista_.sel);
    cuerpo = `<div class="row between"><h2 class="h2">Eventos del ${s.d} de ${MESES[s.m - 1]}</h2>
      <button type="button" class="btn btn-secondary btn-sm" data-dia="${vista_.sel}">Ver todos</button></div>
      ${delDia.length ? delDia.map((x) => itemEvento(x, ahora)).join('') : '<p class="body muted" style="margin:0">No hay eventos ese día.</p>'}`;
  } else if (!todos.length) {
    cuerpo = '<section class="card vacio"><div class="h2" style="margin-bottom:6px">Todavía no tienes eventos</div><p class="body muted" style="margin:0">Pulsa "Nuevo evento" para programar el primero.</p></section>';
  } else {
    cuerpo = `${proximos.length ? `<h2 class="h2">Próximos</h2>${proximos.map((x) => itemEvento(x, ahora)).join('')}` : '<p class="body muted" style="margin:0">No tienes eventos próximos.</p>'}
      ${pasados.length ? `<h2 class="h2">Ya pasaron</h2>${pasados.map((x) => itemEvento(x, ahora)).join('')}` : ''}`;
  }

  return {
    titulo: 'Eventos',
    html: `${petalos(e.perfil.ajustes.adornos)}${barra('Eventos')}
      ${kitsuneActivo(e.perfil) ? miniEventos(proximos, ahora, nombreKitsune(e.perfil)) : ''}
      <button type="button" class="btn btn-primary btn-block" data-ir="/eventos/nuevo">${ICONO.mas}Nuevo evento</button>
      ${htmlCalendario(vista_, marcasEventos(e.eventos, vista_.a, vista_.m), hoy)}
      ${cuerpo}`,
    montar(raiz) {
      montarMini(raiz);
      enlazarCalendario(raiz, vista_, ctx);
      raiz.querySelectorAll('[data-editar-evento]').forEach((b) => b.addEventListener('click', () => ctx.ir(`/eventos/editar/${b.dataset.editarEvento}`)));
    }
  };
}
