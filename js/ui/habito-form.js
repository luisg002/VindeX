import * as store from '../store.js';
import { barra, petalos } from './comun.js';
import { clave, esc, uid } from '../util.js';
import { validarHabito, PLANTILLAS, LETRAS_DIA, NOMBRES_DIA } from '../models.js';

function construir(ctx, previa, plantilla) {
  const base = previa || {
    nombre: plantilla ? plantilla.nombre : '',
    dias: plantilla ? [...plantilla.dias] : [0, 1, 2, 3, 4, 5, 6],
    hora: plantilla ? plantilla.hora : '20:00',
    minutos: plantilla ? String(plantilla.minutos) : '20',
    inicio: clave(), fin: '', aviso: true, notas: '', cumplidos: []
  };
  const titulo = previa ? 'Editar hábito' : 'Nuevo hábito';
  return {
    titulo,
    html: `${petalos(ctx.estado.perfil.ajustes.adornos)}
      ${barra(titulo, { atras: '/habitos' })}
      <form id="form-habito" class="col" style="gap:14px" novalidate>
        <div class="field"><label for="h-nombre">Nombre del hábito</label>
          <input id="h-nombre" class="input" type="text" maxlength="100" value="${esc(base.nombre)}" placeholder="Por ejemplo: Leer 20 minutos">
          <div class="err" id="h-err-nombre" hidden></div></div>
        <div class="field"><span class="lbl" id="h-dias-et">Días</span>
          <div class="row between" style="gap:4px" role="group" aria-labelledby="h-dias-et">
            ${LETRAS_DIA.map((l, i) => `<button type="button" class="day${base.dias.includes(i) ? ' on' : ''}" data-dia="${i}" aria-pressed="${base.dias.includes(i)}" aria-label="${NOMBRES_DIA[i]}">${l}</button>`).join('')}
          </div><div class="err" id="h-err-dias" hidden></div></div>
        <div class="grid2">
          <div class="field"><label for="h-hora">Hora</label><input id="h-hora" class="input" type="time" value="${esc(base.hora)}"></div>
          <div class="field"><label for="h-min">Minutos</label><input id="h-min" class="input" type="number" inputmode="numeric" min="1" max="600" value="${esc(base.minutos)}"><div class="err" id="h-err-min" hidden></div></div>
        </div>
        <div class="grid2">
          <div class="field"><label for="h-inicio">Inicio</label><input id="h-inicio" class="input" type="date" value="${esc(base.inicio)}"><div class="err" id="h-err-inicio" hidden></div></div>
          <div class="field"><label for="h-fin">Fin <span class="muted" style="font-weight:400">(opcional)</span></label><input id="h-fin" class="input" type="date" value="${esc(base.fin)}"><div class="err" id="h-err-fin" hidden></div></div>
        </div>
        <div class="card row between" style="padding:10px 16px">
          <div><div id="h-aviso-et" style="font-size:15px;font-weight:800">Avisarme</div><div class="small">A la hora del hábito</div></div>
          <button type="button" id="h-aviso" class="switch${base.aviso ? ' on' : ''}" role="switch" aria-checked="${base.aviso}" aria-labelledby="h-aviso-et"></button>
        </div>
        <div class="field"><label for="h-notas">Notas</label>
          <textarea id="h-notas" class="textarea" maxlength="1000" placeholder="Por qué quieres este hábito">${esc(base.notas)}</textarea></div>
        <div class="grid2">
          <button type="button" class="btn btn-secondary" data-ir="/habitos">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
        ${previa ? '<button type="button" id="h-eliminar" class="btn btn-danger btn-block">Eliminar hábito</button>' : ''}
      </form>`,
    montar(raiz) {
      const dias = new Set(base.dias);
      raiz.querySelectorAll('[data-dia]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.dia);
        if (dias.has(i)) dias.delete(i); else dias.add(i);
        b.classList.toggle('on', dias.has(i));
        b.setAttribute('aria-pressed', String(dias.has(i)));
      }));
      const sw = raiz.querySelector('#h-aviso');
      sw.addEventListener('click', () => {
        const on = sw.getAttribute('aria-checked') !== 'true';
        sw.setAttribute('aria-checked', String(on));
        sw.classList.toggle('on', on);
      });
      raiz.querySelector('#form-habito').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const datos = {
          nombre: raiz.querySelector('#h-nombre').value,
          dias: [...dias].sort((a, b) => a - b),
          hora: raiz.querySelector('#h-hora').value,
          minutos: raiz.querySelector('#h-min').value,
          inicio: raiz.querySelector('#h-inicio').value,
          fin: raiz.querySelector('#h-fin').value,
          aviso: sw.getAttribute('aria-checked') === 'true',
          notas: raiz.querySelector('#h-notas').value
        };
        const err = validarHabito(datos);
        for (const [campo, sel] of [['nombre', 'nombre'], ['dias', 'dias'], ['minutos', 'min'], ['inicio', 'inicio'], ['fin', 'fin']]) {
          const el = raiz.querySelector(`#h-err-${sel}`);
          el.hidden = !err[campo]; el.textContent = err[campo] || '';
        }
        raiz.querySelector('#h-nombre').classList.toggle('input-error', !!err.nombre);
        if (Object.keys(err).length) { raiz.querySelector('.err:not([hidden])')?.scrollIntoView({ block: 'center' }); return; }
        datos.nombre = datos.nombre.trim();
        datos.minutos = datos.minutos === '' ? '' : Number(datos.minutos);
        const ok = store.actualizar((s) => {
          if (previa) Object.assign(s.habitos.find((x) => x.id === previa.id), datos);
          else s.habitos.push({ id: uid(), ...datos, cumplidos: [] });
        });
        ctx.avisar(ok ? (previa ? 'Hábito actualizado' : 'Hábito guardado') : 'No se pudo guardar en este dispositivo.');
        ctx.ir('/habitos');
      });
      const del = raiz.querySelector('#h-eliminar');
      if (del) del.addEventListener('click', async () => {
        const si = await ctx.confirmar({ titulo: '¿Eliminar este hábito?', texto: `"${previa.nombre}" y su racha se borrarán. No se puede deshacer.`, si: 'Sí, eliminar', peligro: true });
        if (!si) return;
        store.actualizar((s) => { s.habitos = s.habitos.filter((x) => x.id !== previa.id); });
        ctx.avisar('Hábito eliminado');
        ctx.ir('/habitos');
      });
      if (!previa) raiz.querySelector('#h-nombre').focus();
    }
  };
}

export function vistaNuevo(ctx) {
  const plantilla = PLANTILLAS.find((p) => p.id === ctx.params[0]) || null;
  return construir(ctx, null, plantilla);
}

export function vistaEditar(ctx) {
  const previa = ctx.estado.habitos.find((h) => h.id === ctx.params[0]);
  if (!previa) return { titulo: 'Hábito', html: '', redirigir: '/habitos' };
  return construir(ctx, previa, null);
}
