import * as store from '../store.js';
import { barra, petalos } from './comun.js';
import { clave, esc, uid } from '../util.js';
import { validarEvento, AVISOS, avisosPorDefecto } from '../models.js';
import { pedirPermiso } from '../avisos.js';

function construir(ctx, previa) {
  const base = previa ? {
    titulo: previa.titulo, fechaInicio: previa.inicio.slice(0, 10), horaInicio: previa.inicio.slice(11),
    fechaFin: previa.fin ? previa.fin.slice(0, 10) : '', horaFin: previa.fin ? previa.fin.slice(11) : '',
    importante: previa.importante, avisos: [...previa.avisos], lugar: previa.lugar, notas: previa.notas
  } : {
    titulo: '', fechaInicio: clave(), horaInicio: '10:00', fechaFin: '', horaFin: '',
    importante: false, avisos: avisosPorDefecto(false), lugar: '', notas: ''
  };
  const titulo = previa ? 'Editar evento' : 'Nuevo evento';
  const fila = (id, et, f, hh, errId, err) => `<div class="field"><span class="lbl" id="${id}-et">${et}</span>
    <div style="display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:10px" role="group" aria-labelledby="${id}-et">
      <input id="${id}-f" class="input" type="date" value="${esc(f)}" aria-label="${et}: fecha">
      <input id="${id}-h" class="input" type="time" value="${esc(hh)}" aria-label="${et}: hora"></div>
    <div class="err" id="${errId}" hidden></div></div>`;
  return {
    titulo,
    html: `${petalos(ctx.estado.perfil.ajustes.adornos)}${barra(titulo, { atras: '/eventos' })}
      <form id="form-evento" class="col" style="gap:14px" novalidate>
        <div class="field"><label for="e-titulo">Título</label>
          <input id="e-titulo" class="input" type="text" maxlength="100" value="${esc(base.titulo)}" placeholder="¿Qué se viene?">
          <div class="err" id="e-err-titulo" hidden></div></div>
        ${fila('e-ini', 'Inicio', base.fechaInicio, base.horaInicio, 'e-err-inicio')}
        ${fila('e-fin', 'Fin (opcional)', base.fechaFin, base.horaFin, 'e-err-fin')}
        <div class="card card-pink row between" style="padding:10px 16px">
          <div><div id="e-imp-et" style="font-size:15px;font-weight:800">Evento importante</div><div class="small">Suma un aviso 3 días antes</div></div>
          <button type="button" id="e-imp" class="switch${base.importante ? ' on' : ''}" role="switch" aria-checked="${base.importante}" aria-labelledby="e-imp-et"></button>
        </div>
        <div class="field"><span class="lbl" id="e-av-et">Avisos</span>
          <div class="row" style="gap:8px;flex-wrap:wrap" role="group" aria-labelledby="e-av-et">
            ${Object.entries(AVISOS).map(([k, v]) => `<button type="button" class="chip${base.avisos.includes(k) ? ' on' : ''}" data-aviso="${k}" aria-pressed="${base.avisos.includes(k)}">${v.texto}</button>`).join('')}
          </div></div>
        <div class="field"><label for="e-lugar">Lugar <span class="muted" style="font-weight:400">(opcional)</span></label>
          <input id="e-lugar" class="input" type="text" maxlength="100" value="${esc(base.lugar)}" placeholder="¿Dónde será?"></div>
        <div class="field"><label for="e-notas">Notas</label>
          <textarea id="e-notas" class="textarea" maxlength="1000" placeholder="Algo que quieras recordar">${esc(base.notas)}</textarea></div>
        <div class="grid2"><button type="button" class="btn btn-secondary" data-ir="/eventos">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button></div>
        ${previa ? '<button type="button" id="e-eliminar" class="btn btn-danger btn-block">Eliminar evento</button>' : ''}
      </form>`,
    montar(raiz) {
      const avisos = new Set(base.avisos);
      const q = (s) => raiz.querySelector(s);
      const pintarAvisos = () => raiz.querySelectorAll('[data-aviso]').forEach((b) => {
        b.classList.toggle('on', avisos.has(b.dataset.aviso));
        b.setAttribute('aria-pressed', String(avisos.has(b.dataset.aviso)));
      });
      raiz.querySelectorAll('[data-aviso]').forEach((b) => b.addEventListener('click', () => {
        if (avisos.has(b.dataset.aviso)) avisos.delete(b.dataset.aviso); else avisos.add(b.dataset.aviso);
        pintarAvisos();
      }));
      const imp = q('#e-imp');
      imp.addEventListener('click', () => {
        const on = imp.getAttribute('aria-checked') !== 'true';
        imp.setAttribute('aria-checked', String(on));
        imp.classList.toggle('on', on);
        if (on) avisos.add('3d'); else avisos.delete('3d'); // RN-08
        pintarAvisos();
      });
      q('#form-evento').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const d = {
          titulo: q('#e-titulo').value, fechaInicio: q('#e-ini-f').value, horaInicio: q('#e-ini-h').value,
          fechaFin: q('#e-fin-f').value, horaFin: q('#e-fin-h').value
        };
        const err = validarEvento(d);
        for (const [c, id] of [['titulo', 'titulo'], ['inicio', 'inicio'], ['fin', 'fin']]) {
          const el = q(`#e-err-${id}`); el.hidden = !err[c]; el.textContent = err[c] || '';
        }
        q('#e-titulo').classList.toggle('input-error', !!err.titulo);
        if (Object.keys(err).length) { q('.err:not([hidden])')?.scrollIntoView({ block: 'center' }); return; }
        const datos = {
          titulo: d.titulo.trim(),
          inicio: `${d.fechaInicio}T${d.horaInicio}`,
          fin: d.fechaFin ? `${d.fechaFin}T${d.horaFin}` : '',
          lugar: q('#e-lugar').value.trim(), notas: q('#e-notas').value,
          importante: imp.getAttribute('aria-checked') === 'true',
          avisos: Object.keys(AVISOS).filter((k) => avisos.has(k)) // en orden de menor a mayor anticipación
        };
        const ok = store.actualizar((s) => {
          if (previa) {
            Object.assign(s.eventos.find((x) => x.id === previa.id), datos);
            s.avisosDados = (s.avisosDados || []).filter((k) => !k.startsWith(`e|${previa.id}|`)); // si cambia la fecha, vuelve a avisar
          } else s.eventos.push({ id: uid(), ...datos });
        });
        pedirPermiso();
        ctx.avisar(ok ? (previa ? 'Evento actualizado' : 'Evento guardado') : 'No se pudo guardar en este dispositivo.');
        ctx.ir('/eventos');
      });
      const del = q('#e-eliminar');
      if (del) del.addEventListener('click', async () => {
        const si = await ctx.confirmar({ titulo: '¿Eliminar este evento?', texto: `"${previa.titulo}" se borrará y no se puede deshacer.`, si: 'Sí, eliminar', peligro: true });
        if (!si) return;
        store.actualizar((s) => { s.eventos = s.eventos.filter((x) => x.id !== previa.id); });
        ctx.avisar('Evento eliminado');
        ctx.ir('/eventos');
      });
      if (!previa) q('#e-titulo').focus();
    }
  };
}

export const vistaNuevo = (ctx) => construir(ctx, null);
export function vistaEditar(ctx) {
  const previa = ctx.estado.eventos.find((x) => x.id === ctx.params[0]);
  if (!previa) return { titulo: 'Evento', html: '', redirigir: '/eventos' };
  return construir(ctx, previa);
}
