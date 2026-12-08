import * as store from '../store.js';
import { barra, petalos } from './comun.js';
import { clave, esc, uid } from '../util.js';
import { validarTarea, PRIORIDADES } from '../models.js';

export function vista(ctx) {
  const id = ctx.params[0] || null;
  const previa = id ? ctx.estado.tareas.find((t) => t.id === id) : null;
  if (id && !previa) return { titulo: 'Tarea', redirigir: '/tareas' };
  const t = previa || { titulo: '', inicio: clave(), limite: '', prioridad: 'media', notas: '', hecha: false };
  const titulo = previa ? 'Editar tarea' : 'Nueva tarea';

  return {
    titulo,
    html: `${petalos(ctx.estado.perfil.ajustes.adornos)}
      ${barra(titulo, { atras: '/tareas' })}
      <form id="form-tarea" class="col" style="gap:14px" novalidate>
        <div class="field">
          <label for="t-titulo">Título</label>
          <input id="t-titulo" class="input" type="text" maxlength="100" value="${esc(t.titulo)}" placeholder="¿Qué tienes que hacer?" aria-describedby="t-err-titulo">
          <div class="err" id="t-err-titulo" hidden></div>
        </div>
        <div class="grid2">
          <div class="field"><label for="t-inicio">Inicio</label><input id="t-inicio" class="input" type="date" value="${esc(t.inicio)}"></div>
          <div class="field"><label for="t-limite">Fecha límite</label><input id="t-limite" class="input" type="date" value="${esc(t.limite)}" aria-describedby="t-err-limite"></div>
        </div>
        <div class="err" id="t-err-limite" hidden></div>
        <div class="field">
          <span class="lbl" id="t-prio-et">Prioridad</span>
          <div class="row" style="gap:8px" role="radiogroup" aria-labelledby="t-prio-et">
            ${PRIORIDADES.map((p) => `<button type="button" class="chip${t.prioridad === p ? ' on' : ''}" data-prio="${p}" role="radio" aria-checked="${t.prioridad === p}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}
          </div>
        </div>
        <div class="field">
          <label for="t-notas">Notas</label>
          <textarea id="t-notas" class="textarea" maxlength="1000" placeholder="Detalles, enlaces, lo que necesites">${esc(t.notas)}</textarea>
        </div>
        <div class="grid2">
          <button type="button" class="btn btn-secondary" data-ir="/tareas">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
        ${previa ? '<button type="button" id="t-eliminar" class="btn btn-danger btn-block">Eliminar tarea</button>' : ''}
      </form>`,
    montar(raiz) {
      let prio = t.prioridad;
      raiz.querySelectorAll('[data-prio]').forEach((b) => b.addEventListener('click', () => {
        prio = b.dataset.prio;
        raiz.querySelectorAll('[data-prio]').forEach((x) => {
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-checked', String(x === b));
        });
      }));

      raiz.querySelector('#form-tarea').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const datos = {
          titulo: raiz.querySelector('#t-titulo').value,
          inicio: raiz.querySelector('#t-inicio').value,
          limite: raiz.querySelector('#t-limite').value,
          prioridad: prio,
          notas: raiz.querySelector('#t-notas').value
        };
        const errores = validarTarea(datos);
        const eT = raiz.querySelector('#t-err-titulo');
        const eL = raiz.querySelector('#t-err-limite');
        eT.hidden = !errores.titulo; eT.textContent = errores.titulo || '';
        eL.hidden = !errores.limite; eL.textContent = errores.limite || '';
        raiz.querySelector('#t-titulo').classList.toggle('input-error', !!errores.titulo);
        raiz.querySelector('#t-limite').classList.toggle('input-error', !!errores.limite);
        if (Object.keys(errores).length) {
          (errores.titulo ? raiz.querySelector('#t-titulo') : raiz.querySelector('#t-limite')).focus();
          return;
        }
        datos.titulo = datos.titulo.trim();
        const ok = store.actualizar((s) => {
          if (previa) Object.assign(s.tareas.find((x) => x.id === id), datos);
          else s.tareas.push({ id: uid(), ...datos, hecha: false });
        });
        ctx.avisar(ok ? (previa ? 'Tarea actualizada' : 'Tarea guardada') : 'No se pudo guardar en este dispositivo.');
        ctx.ir('/tareas');
      });

      const del = raiz.querySelector('#t-eliminar');
      if (del) del.addEventListener('click', async () => {
        const si = await ctx.confirmar({ titulo: '¿Eliminar esta tarea?', texto: `"${previa.titulo}" se borrará y no se puede deshacer.`, si: 'Sí, eliminar', peligro: true });
        if (!si) return;
        store.actualizar((s) => { s.tareas = s.tareas.filter((x) => x.id !== id); });
        ctx.avisar('Tarea eliminada');
        ctx.ir('/tareas');
      });
      if (!previa) raiz.querySelector('#t-titulo').focus();
    }
  };
}
