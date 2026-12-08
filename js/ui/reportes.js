import { barra, petalos, ICONO } from './comun.js';
import { MESES, ahoraClave, esc, partes, clave } from '../util.js';
import { cumplimientoMes, mensajeCumplimiento, reporteTareasMes, reporteEventosMes, primerMesConDatos, textoFecha } from '../models.js';
import { tarjetaMini, montarMini, nombreKitsune, kitsuneActivo } from './kitsune.js';
import { itemEvento } from './eventos.js';
import { itemTarea, enlazarTareas } from './comun.js';

const mes = { a: null, m: null };

function iniciar(e) {
  const hoy = partes(clave());
  if (mes.a === null) { mes.a = hoy.a; mes.m = hoy.m; }
  const min = primerMesConDatos(e, clave());
  return { hoy, min };
}

function selector(hoy, min) {
  const enMin = mes.a * 12 + mes.m <= min.a * 12 + min.m;
  const enActual = mes.a * 12 + mes.m >= hoy.a * 12 + hoy.m;
  const nombre = MESES[mes.m - 1][0].toUpperCase() + MESES[mes.m - 1].slice(1);
  return `<div class="row between card" style="padding:8px 10px">
    <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="-1" aria-label="Mes anterior"${enMin ? ' disabled' : ''}>${ICONO.izq}</button>
    <div class="h2" aria-live="polite">${nombre} ${mes.a}</div>
    <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="1" aria-label="Mes siguiente"${enActual ? ' disabled' : ''}>${ICONO.der}</button>
  </div>`;
}

function enlazar(raiz, ctx, extra) {
  raiz.querySelectorAll('[data-mes]').forEach((b) => b.addEventListener('click', () => {
    mes.m += Number(b.dataset.mes);
    if (mes.m < 1) { mes.m = 12; mes.a--; }
    if (mes.m > 12) { mes.m = 1; mes.a++; }
    ctx.repintar();
  }));
  if (extra) extra(raiz);
}

const tile = (n, et) => `<div class="card" style="padding:14px 12px;text-align:center"><div style="font-size:28px;font-weight:800;line-height:1.1">${n}</div><div class="small" style="margin-top:2px">${et}</div></div>`;
const vacio = (txt) => `<section class="card vacio"><p class="body muted" style="margin:0">${txt}</p></section>`;

/** El kitsune reacciona al cumplimiento del mes (rangos de RN-07). */
function miniMes(ctx, pct) {
  const p = ctx.estado.perfil;
  if (!kitsuneActivo(p)) return '';
  const n = nombreKitsune(p);
  if (pct === null) return tarjetaMini('dormido', n, 'Sin hábitos que medir este mes: me echo una siesta.');
  if (pct >= 80) return tarjetaMini('celebrando', n, '¡Qué mes tan bueno! Estoy orgulloso de ti.');
  if (pct >= 50) return tarjetaMini('contento', n, 'Vas bien. ¡Sigamos juntos!');
  return tarjetaMini('atento', n, 'Aquí estoy contigo: retomemos el ritmo poco a poco.');
}

function marco(ctx, titulo, cuerpo, { hoy, min }, extra = '') {
  return `${petalos(ctx.estado.perfil.ajustes.adornos)}${barra(titulo, { atras: titulo === 'Reportes' ? '/inicio' : '/reportes' })}${selector(hoy, min)}${extra}${cuerpo}`;
}

const CHEV = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

export function vista(ctx) {
  const c = iniciar(ctx.estado);
  const fila = (ir, t, m) => `<button type="button" class="item" data-ir="${ir}" style="width:100%;text-align:left;cursor:pointer;color:var(--ink);font-family:inherit;min-height:72px">
    <span class="grow"><span class="t" style="display:block">${t}</span><span class="m" style="display:block">${m}</span></span>${CHEV}</button>`;
  return {
    titulo: 'Reportes',
    html: marco(ctx, 'Reportes', `${fila('/reportes/general', 'Reporte general', 'Todo el mes en una vista')}
      ${fila('/reportes/tareas', 'Tareas', 'Hechas, próximas y vencidas')}
      ${fila('/reportes/eventos', 'Eventos', 'Los que ya pasaron y los que vienen')}
      ${fila('/reportes/habitos', 'Hábitos', 'Porcentaje, rachas y ánimo')}`, c),
    montar: (raiz) => enlazar(raiz, ctx)
  };
}

export function vistaGeneral(ctx) {
  const c = iniciar(ctx.estado);
  const e = ctx.estado;
  const hoy = clave();
  const ahora = ahoraClave();
  const t = reporteTareasMes(e.tareas, mes.a, mes.m, hoy);
  const ev = reporteEventosMes(e.eventos, mes.a, mes.m, ahora);
  const h = cumplimientoMes(e.habitos, mes.a, mes.m, hoy);
  const hayDatos = t.total || ev.total || h.posibles;
  let cuerpo;
  if (!hayDatos) cuerpo = vacio('No hay datos en este mes. Crea tareas, eventos o hábitos para ver tu reporte.');
  else {
    const pctT = t.total ? Math.round((t.hechas / t.total) * 100) : null;
    const base = h.pct !== null ? mensajeCumplimiento(h.pct) : pctT !== null ? mensajeCumplimiento(pctT) : '¡Buen mes!';
    cuerpo = `<div class="grid2">
        ${tile(`${t.hechas} de ${t.total}`, 'tareas hechas')}
        ${tile(ev.pasaron.length, 'eventos vividos')}
        ${tile(h.pct === null ? '—' : h.pct + '%', 'de hábitos cumplidos')}
        ${tile(h.mejorRacha.dias ? `${h.mejorRacha.dias} ${h.mejorRacha.dias === 1 ? 'día' : 'días'}` : '—', 'mejor racha')}
      </div>
      <div class="card card-pink" style="padding:14px 16px"><div class="label-up" style="margin-bottom:4px">Resumen</div>
        <p class="body" style="margin:0">${esc(base)}${t.vencidas.length ? ` Tienes ${t.vencidas.length} ${t.vencidas.length === 1 ? 'tarea vencida' : 'tareas vencidas'}.` : ''}</p></div>
      <div class="card" style="padding:14px 16px">
        <div class="row between" style="margin-bottom:6px"><span class="label-up">Tareas</span><strong style="font-size:14px">${pctT === null ? '—' : pctT + '%'}</strong></div>
        <div class="bar"><i style="width:${pctT || 0}%"></i></div>
        <div class="row between" style="margin:12px 0 6px"><span class="label-up">Hábitos</span><strong style="font-size:14px">${h.pct === null ? '—' : h.pct + '%'}</strong></div>
        <div class="bar"><i style="width:${h.pct || 0}%"></i></div></div>`;
  }
  return { titulo: 'Reporte general', html: marco(ctx, 'Reporte general', cuerpo, c, miniMes(ctx, h.pct)), montar: (raiz) => { montarMini(raiz); enlazar(raiz, ctx); } };
}

export function vistaTareas(ctx) {
  const c = iniciar(ctx.estado);
  const hoy = clave();
  const r = reporteTareasMes(ctx.estado.tareas, mes.a, mes.m, hoy);
  let cuerpo;
  if (!r.total) cuerpo = vacio('No hay tareas con fecha límite en este mes.');
  else {
    const p1 = (r.hechas / r.total) * 100;
    const p2 = p1 + (r.vencidas.length / r.total) * 100;
    cuerpo = `<section class="card" style="padding:16px"><div class="row" style="gap:18px">
        <div class="pastel" role="img" aria-label="Gráfica: ${r.hechas} hechas, ${r.vencidas.length} vencidas, ${r.proximas} próximas" style="background:conic-gradient(var(--ink) 0 ${p1}%, var(--late) ${p1}% ${p2}%, var(--lila-300) ${p2}% 100%)"></div>
        <div class="col" style="gap:8px;font-size:14px;font-weight:700">
          <div class="row" style="gap:8px"><span class="dot" style="background:var(--ink)"></span>Hechas · ${r.hechas}</div>
          <div class="row" style="gap:8px"><span class="dot" style="background:var(--late)"></span>Vencidas · ${r.vencidas.length}</div>
          <div class="row" style="gap:8px"><span class="dot" style="background:var(--lila-300)"></span>Próximas · ${r.proximas}</div></div></div></section>
      ${r.vencidas.length ? `<h2 class="h2">Vencidas</h2>${r.vencidas.map((t) => itemTarea(t, hoy)).join('')}
        <div class="card card-pink" style="padding:12px 16px"><p class="body" style="margin:0">No pasa nada: hoy es buen día para ponerte al corriente.</p></div>`
      : '<div class="card card-pink" style="padding:12px 16px"><p class="body" style="margin:0">No tienes tareas vencidas este mes. ¡Bien hecho!</p></div>'}`;
  }
  return { titulo: 'Reporte de tareas', html: marco(ctx, 'Reporte de tareas', cuerpo, c), montar: (raiz) => { enlazarTareas(raiz, ctx); enlazar(raiz, ctx); } };
}

export function vistaEventos(ctx) {
  const c = iniciar(ctx.estado);
  const ahora = ahoraClave();
  const r = reporteEventosMes(ctx.estado.eventos, mes.a, mes.m, ahora);
  let cuerpo;
  if (!r.total) cuerpo = vacio('No hay eventos en este mes.');
  else cuerpo = `<div class="grid2">${tile(r.pasaron.length, 'ya pasaron')}${tile(r.porVenir.length, 'por venir')}</div>
    ${r.pasaron.length ? `<h2 class="h2">Ya pasaron</h2>${r.pasaron.map((x) => itemEvento(x, ahora)).join('')}` : ''}
    ${r.porVenir.length ? `<h2 class="h2">Por venir</h2>${r.porVenir.map((x) => itemEvento(x, ahora)).join('')}` : ''}`;
  return { titulo: 'Reporte de eventos', html: marco(ctx, 'Reporte de eventos', cuerpo, c),
    montar: (raiz) => { raiz.querySelectorAll('[data-editar-evento]').forEach((b) => b.addEventListener('click', () => ctx.ir(`/eventos/editar/${b.dataset.editarEvento}`))); enlazar(raiz, ctx); } };
}

export function vistaHabitos(ctx) {
  const c = iniciar(ctx.estado);
  const r = cumplimientoMes(ctx.estado.habitos, mes.a, mes.m, clave());
  let cuerpo;
  if (r.pct === null) cuerpo = vacio('No hay hábitos que medir en este mes. Agrega uno y empieza a marcarlo.');
  else cuerpo = `<div class="card card-pink" style="padding:16px;text-align:center">
      <div style="font-size:44px;font-weight:800;line-height:1">${r.pct}%</div>
      <div class="small" style="margin:4px 0 8px">de tus hábitos cumplidos este mes</div>
      <div class="body" style="font-weight:700">${esc(mensajeCumplimiento(r.pct))}</div></div>
    <div class="card col" style="padding:14px 16px;gap:12px">
      ${r.porHabito.map((p) => `<div><div class="row between" style="margin-bottom:5px"><span style="font-size:15px;font-weight:800">${esc(p.habito.nombre)}</span><span class="small">${p.pct}% · ${p.hechos} de ${p.posibles}</span></div>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.pct}" aria-label="${esc(p.habito.nombre)}"><i style="width:${p.pct}%"></i></div></div>`).join('')}</div>
    <div class="row between card" style="padding:12px 16px"><span class="label-up">Mejor racha</span>
      <strong style="font-size:16px">${esc(r.mejorRacha.nombre || '—')}${r.mejorRacha.dias ? ` · ${r.mejorRacha.dias} ${r.mejorRacha.dias === 1 ? 'día' : 'días'}` : ''}</strong></div>`;
  return { titulo: 'Reporte de hábitos', html: marco(ctx, 'Reporte de hábitos', cuerpo, c, miniMes(ctx, r.pct)), montar: (raiz) => { montarMini(raiz); enlazar(raiz, ctx); } };
}
