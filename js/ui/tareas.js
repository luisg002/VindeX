import * as store from '../store.js';
import { barra, petalos, itemTarea, enlazarTareas, ICONO } from './comun.js';
import { MESES, clave, esc, partes } from '../util.js';
import { agruparTareas, resumenTareas, marcasMes, semanasDelMes } from '../models.js';

const vista_ = { a: null, m: null, sel: null }; // mes que se ve y día elegido

function pastel(r) {
  if (!r.total) return '<div class="vacio muted body" style="padding:8px 0">Aún no hay tareas para graficar.</div>';
  const p1 = (r.hechas / r.total) * 100;
  const p2 = p1 + (r.vencidas / r.total) * 100;
  return `<div class="row" style="gap:18px">
    <div class="pastel" role="img" aria-label="Gráfica: ${r.hechas} hechas, ${r.vencidas} vencidas, ${r.proximas} próximas" style="background:conic-gradient(var(--ink) 0 ${p1}%, var(--late) ${p1}% ${p2}%, var(--lila-300) ${p2}% 100%)"></div>
    <div class="col" style="gap:8px;font-size:14px;font-weight:700">
      <div class="row" style="gap:8px"><span class="dot" style="background:var(--ink)"></span>Hechas · ${r.hechas}</div>
      <div class="row" style="gap:8px"><span class="dot" style="background:var(--late)"></span>Vencidas · ${r.vencidas}</div>
      <div class="row" style="gap:8px"><span class="dot" style="background:var(--lila-300)"></span>Próximas · ${r.proximas}</div>
    </div>
  </div>`;
}

function seccion(titulo, lista, hoy) {
  if (!lista.length) return '';
  return `<h2 class="h2">${titulo}</h2>${lista.map((t) => itemTarea(t, hoy)).join('')}`;
}

export function vista(ctx) {
  const e = ctx.estado;
  const hoy = clave();
  const h = partes(hoy);
  if (vista_.a === null) { vista_.a = h.a; vista_.m = h.m; }
  const marcas = marcasMes(e.tareas, vista_.a, vista_.m, hoy);
  const celdas = semanasDelMes(vista_.a, vista_.m).map((c) => {
    const mk = marcas[c.k];
    const cl = ['d'];
    if (c.fuera) cl.push('out');
    if (c.k === hoy) cl.push('today');
    if (c.k === vista_.sel) cl.push('sel');
    if (mk) { cl.push('has'); if (mk.late) cl.push('late'); }
    return `<button type="button" class="${cl.join(' ')}" data-dia="${c.k}" aria-label="${c.d} de ${MESES[Number(c.k.slice(5, 7)) - 1]}${mk ? ', con tareas' : ''}"${c.k === vista_.sel ? ' aria-pressed="true"' : ''}>${c.d}</button>`;
  }).join('');

  const g = agruparTareas(e.tareas, hoy);
  let cuerpo;
  if (vista_.sel) {
    const delDia = e.tareas.filter((t) => t.limite === vista_.sel);
    const s = partes(vista_.sel);
    cuerpo = `<div class="row between"><h2 class="h2">Tareas del ${s.d} de ${MESES[s.m - 1]}</h2>
        <button type="button" class="btn btn-secondary btn-sm" data-dia="${vista_.sel}">Ver todas</button></div>
      ${delDia.length ? delDia.map((t) => itemTarea(t, hoy)).join('') : '<p class="body muted" style="margin:0">No hay tareas con fecha límite ese día.</p>'}`;
  } else if (!e.tareas.length) {
    cuerpo = '<section class="card vacio"><div class="h2" style="margin-bottom:6px">Todavía no tienes tareas</div><p class="body muted" style="margin:0">Pulsa "Nueva tarea" para crear la primera.</p></section>';
  } else {
    cuerpo = seccion('Vencidas', g.vencidas, hoy) + seccion('A vencer', g.porVencer, hoy) + seccion('Pendientes', g.pendientes, hoy) + seccion('Hechas', g.hechas, hoy);
  }

  return {
    titulo: 'Tareas',
    html: `${petalos(e.perfil.ajustes.adornos)}
      ${barra('Tareas')}
      <button type="button" class="btn btn-primary btn-block" data-ir="/tareas/nueva">${ICONO.mas}Nueva tarea</button>
      <section class="card" style="padding:12px 12px 10px" aria-label="Calendario">
        <div class="row between" style="margin-bottom:4px">
          <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="-1" aria-label="Mes anterior">${ICONO.izq}</button>
          <div class="h2" aria-live="polite">${MESES[vista_.m - 1][0].toUpperCase() + MESES[vista_.m - 1].slice(1)} ${vista_.a}</div>
          <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="1" aria-label="Mes siguiente">${ICONO.der}</button>
        </div>
        <div class="cal"><span class="w" aria-hidden="true">D</span><span class="w" aria-hidden="true">L</span><span class="w" aria-hidden="true">M</span><span class="w" aria-hidden="true">M</span><span class="w" aria-hidden="true">J</span><span class="w" aria-hidden="true">V</span><span class="w" aria-hidden="true">S</span>${celdas}</div>
      </section>
      ${cuerpo}
      <section class="card"><div class="label-up" style="margin-bottom:8px">Resumen</div>${pastel(resumenTareas(e.tareas, hoy))}</section>
      <section class="card"><label class="label-up" for="notas-rapidas" style="display:block;margin-bottom:8px">Notas rápidas</label>
        <textarea id="notas-rapidas" class="textarea" maxlength="2000" placeholder="Escribe algo para no olvidarlo">${esc(e.notas)}</textarea></section>`,
    montar(raiz) {
      enlazarTareas(raiz, ctx);
      raiz.querySelectorAll('[data-mes]').forEach((b) => b.addEventListener('click', () => {
        vista_.m += Number(b.dataset.mes);
        if (vista_.m < 1) { vista_.m = 12; vista_.a--; }
        if (vista_.m > 12) { vista_.m = 1; vista_.a++; }
        ctx.repintar();
      }));
      raiz.querySelectorAll('[data-dia]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.dia;
        vista_.sel = vista_.sel === k ? null : k;
        const p = partes(k);
        vista_.a = p.a; vista_.m = p.m;
        ctx.repintar();
      }));
      const notas = raiz.querySelector('#notas-rapidas');
      notas.addEventListener('input', () => {
        if (!store.actualizar((s) => { s.notas = notas.value; })) ctx.avisar('No se pudo guardar en este dispositivo.');
      });
    }
  };
}
