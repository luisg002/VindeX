// Calendario mensual compartido por Tareas y Eventos (domingo primero).
import { ICONO } from './comun.js';
import { MESES, partes } from '../util.js';
import { semanasDelMes } from '../models.js';

/** v = { a, m, sel }  ·  marcas = { 'AAAA-MM-DD': { late } } */
export function htmlCalendario(v, marcas, hoy) {
  const celdas = semanasDelMes(v.a, v.m).map((c) => {
    const mk = marcas[c.k];
    const cl = ['d'];
    if (c.fuera) cl.push('out');
    if (c.k === hoy) cl.push('today');
    if (c.k === v.sel) cl.push('sel');
    if (mk) { cl.push('has'); if (mk.late) cl.push('late'); }
    return `<button type="button" class="${cl.join(' ')}" data-dia="${c.k}" aria-label="${c.d} de ${MESES[Number(c.k.slice(5, 7)) - 1]}${mk ? ', con elementos' : ''}"${c.k === v.sel ? ' aria-pressed="true"' : ''}>${c.d}</button>`;
  }).join('');
  const nombre = MESES[v.m - 1][0].toUpperCase() + MESES[v.m - 1].slice(1);
  return `<section class="card" style="padding:12px 12px 10px" aria-label="Calendario">
    <div class="row between" style="margin-bottom:4px">
      <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="-1" aria-label="Mes anterior">${ICONO.izq}</button>
      <div class="h2" aria-live="polite">${nombre} ${v.a}</div>
      <button type="button" class="iconbtn" style="width:40px;height:40px;border-radius:10px" data-mes="1" aria-label="Mes siguiente">${ICONO.der}</button>
    </div>
    <div class="cal">${['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((l) => `<span class="w" aria-hidden="true">${l}</span>`).join('')}${celdas}</div>
  </section>`;
}

export function enlazarCalendario(raiz, v, ctx) {
  raiz.querySelectorAll('[data-mes]').forEach((b) => b.addEventListener('click', () => {
    v.m += Number(b.dataset.mes);
    if (v.m < 1) { v.m = 12; v.a--; }
    if (v.m > 12) { v.m = 1; v.a++; }
    ctx.repintar();
  }));
  raiz.querySelectorAll('[data-dia]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.dia;
    v.sel = v.sel === k ? null : k;
    const p = partes(k);
    v.a = p.a; v.m = p.m;
    ctx.repintar();
  }));
}
