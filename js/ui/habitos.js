import * as store from '../store.js';
import { barra, petalos, ICONO } from './comun.js';
import { clave, esc, sumarDias } from '../util.js';
import { tarjetaColas, nombreKitsune, kitsuneActivo } from './kitsune.js';
import { lluvia } from './petalos.js';
import { colasKitsune, habitosDeHoy, avanceHoy, cumplidoEn, racha, rachaEnPeligro, textoRacha, textoDias, PLANTILLAS, tocaEn } from '../models.js';

const cap = (t) => t[0].toUpperCase() + t.slice(1);

export function pestanas(activa) {
  return `<div class="grid2" style="gap:8px" role="tablist">
    <button type="button" class="btn ${activa === 'hoy' ? 'btn-primary' : 'btn-secondary'}" style="height:44px" data-ir="/habitos" role="tab" aria-selected="${activa === 'hoy'}">Hoy</button>
    <button type="button" class="btn ${activa === 'agregar' ? 'btn-primary' : 'btn-secondary'}" style="height:44px" data-ir="/habitos/agregar" role="tab" aria-selected="${activa === 'agregar'}">Agregar</button>
  </div>`;
}

function itemHabito(h, hoy) {
  const hecho = cumplidoEn(h, hoy);
  const peligro = rachaEnPeligro(h, hoy);
  const estilo = peligro ? ' style="border-color:var(--soon-line);background:var(--soon-bg)"' : '';
  const badge = hecho ? '<span class="badge badge-ok">Hecho</span>' : peligro ? '<span class="badge badge-soon">En peligro</span>' : '';
  return `<div class="item${hecho ? ' done' : ''}"${estilo}>
    <button type="button" class="check${hecho ? ' on' : ''}" data-marcar="${esc(h.id)}" role="checkbox" aria-checked="${hecho}" aria-label="${hecho ? 'Desmarcar' : 'Marcar como hecho hoy'}: ${esc(h.nombre)}">${hecho ? ICONO.palomita : ''}</button>
    <button type="button" class="item-main" data-editar-habito="${esc(h.id)}" aria-label="Editar hábito: ${esc(h.nombre)}">
      <div class="t">${esc(h.nombre)}</div>
      <div class="m"${peligro ? ' style="color:var(--soon-text)"' : ''}>${esc(textoRacha(h, hoy))}${peligro ? ' · ¡no la pierdas!' : ''}</div>
    </button>${badge}</div>`;
}

export function vista(ctx) {
  const e = ctx.estado;
  const hoy = clave();
  const deHoy = habitosDeHoy(e.habitos, hoy);
  const otros = e.habitos.filter((h) => !tocaEn(h, hoy));
  const av = avanceHoy(e.habitos, hoy);
  const pct = av.total ? Math.round((av.hechos / av.total) * 100) : 0;

  let cuerpo;
  if (!e.habitos.length) {
    cuerpo = `<section class="card vacio"><div class="h2" style="margin-bottom:6px">Aún no tienes hábitos</div>
      <p class="body muted" style="margin:0 0 12px">Elige una plantilla o crea el tuyo para empezar una racha.</p>
      <button type="button" class="btn btn-primary" data-ir="/habitos/agregar">Agregar un hábito</button></section>`;
  } else {
    cuerpo = `${kitsuneActivo(e.perfil) ? tarjetaColas(colasKitsune(e.habitos, hoy), nombreKitsune(e.perfil)) : ''}
      <div class="col" style="gap:6px">
        <div class="row between"><span class="label-up">Avance de hoy</span><strong style="font-size:14px">${av.hechos} de ${av.total}</strong></div>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Avance de hoy"><i style="width:${pct}%"></i></div></div>
      ${deHoy.length ? deHoy.map((h) => itemHabito(h, hoy)).join('') : '<p class="body muted" style="margin:0">Hoy no te toca ningún hábito. ¡Descansa!</p>'}
      ${otros.length ? `<h2 class="h2">Otros días</h2>${otros.map((h) => `<div class="item"><button type="button" class="item-main" data-editar-habito="${esc(h.id)}" aria-label="Editar hábito: ${esc(h.nombre)}"><div class="t">${esc(h.nombre)}</div><div class="m">${esc(cap(textoDias(h.dias)))}</div></button></div>`).join('')}` : ''}`;
  }

  return {
    titulo: 'Hábitos',
    html: `${petalos(e.perfil.ajustes.adornos)}${barra('Hábitos')}${pestanas('hoy')}${cuerpo}`,
    montar(raiz) {
      raiz.querySelectorAll('[data-marcar]').forEach((b) => b.addEventListener('click', () => {
        const antes = avanceHoy(store.obtener().habitos, hoy);
        const cumplidoAntes = antes.total > 0 && antes.hechos === antes.total;
        const ok = store.actualizar((s) => {
          const h = s.habitos.find((x) => x.id === b.dataset.marcar);
          if (!h) return;
          h.cumplidos = cumplidoEn(h, hoy) ? h.cumplidos.filter((k) => k !== hoy) : [...h.cumplidos, hoy].sort();
        });
        if (!ok) ctx.avisar('No se pudo guardar en este dispositivo.');
        ctx.repintar();
        const nuevo = avanceHoy(store.obtener().habitos, hoy);
        if (nuevo.total > 0 && nuevo.hechos === nuevo.total && !cumplidoAntes) lluvia();
      }));
      raiz.querySelectorAll('[data-editar-habito]').forEach((b) => b.addEventListener('click', () => ctx.ir(`/habitos/editar/${b.dataset.editarHabito}`)));
    }
  };
}

export function vistaElegir(ctx) {
  const chev = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const fila = (ir, titulo, detalle, extra = '') => `<button type="button" class="item" data-ir="${ir}" style="width:100%;text-align:left;cursor:pointer;color:var(--ink);font-family:inherit${extra}">
    <span class="grow"><span class="t" style="display:block">${esc(titulo)}</span><span class="m" style="display:block">${esc(detalle)}</span></span>${chev}</button>`;
  return {
    titulo: 'Agregar hábito',
    html: `${petalos(ctx.estado.perfil.ajustes.adornos)}${barra('Hábitos')}${pestanas('agregar')}
      <h2 class="h2" style="margin-top:4px">Escoge o crea un hábito</h2>
      ${PLANTILLAS.map((p) => fila(`/habitos/nuevo/${p.id}`, p.nombre, cap(textoDias(p.dias)))).join('')}
      ${fila('/habitos/nuevo', 'Crea un hábito', 'Con tu propio nombre y días', ';border-style:dashed;background:transparent')}`
  };
}
