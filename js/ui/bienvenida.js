import * as store from '../store.js';
import { MESES, clave, esc } from '../util.js';
import { cumpleValido } from '../models.js';
import { escenaBienvenida, montarBienvenida } from './kitsune.js';

export function opcionesCumple(dia = '', mes = '') {
  const dias = ['<option value="">Día</option>']
    .concat(Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}"${String(i + 1) === String(dia) ? ' selected' : ''}>${i + 1}</option>`));
  const meses = ['<option value="">Mes</option>']
    .concat(MESES.map((m, i) => `<option value="${i + 1}"${String(i + 1) === String(mes) ? ' selected' : ''}>${m}</option>`));
  return { dias: dias.join(''), meses: meses.join('') };
}

export function vista(ctx) {
  const o = opcionesCumple();
  return {
    titulo: 'Bienvenida',
    html: `<div class="topbar"><div class="brand">VindeX</div></div>
      ${escenaBienvenida()}
      <div class="col" style="gap:4px">
        <h1 class="h1" style="font-size:28px">¡Bienvenido!</h1>
        <p class="body muted" style="margin:0">Cuéntanos lo básico para empezar. No hace falta crear una cuenta.</p>
      </div>
      <form id="form-bienvenida" class="col" style="gap:14px" novalidate>
        <div class="field">
          <label for="b-nombre">Tu nombre</label>
          <input id="b-nombre" class="input" type="text" maxlength="40" autocomplete="given-name" placeholder="¿Cómo te llamamos?">
          <div class="err" id="b-err-nombre" hidden></div>
        </div>
        <div class="field">
          <span class="lbl" id="b-cumple-et">Tu cumpleaños <span class="muted" style="font-weight:400">(opcional)</span></span>
          <div class="grid2" role="group" aria-labelledby="b-cumple-et">
            <select id="b-dia" class="input" aria-label="Día">${o.dias}</select>
            <select id="b-mes" class="input" aria-label="Mes">${o.meses}</select>
          </div>
          <div class="err" id="b-err-cumple" hidden></div>
        </div>
        <div class="field">
          <label for="b-kitsune">Nombre de tu kitsune <span class="muted" style="font-weight:400">(opcional)</span></label>
          <input id="b-kitsune" class="input" type="text" maxlength="20" placeholder="Kitsune">
        </div>
        <div class="card card-soft" style="padding:12px 14px">
          <p class="small" style="margin:0">Tus datos se quedan en tu dispositivo. VindeX no pide correo ni contraseña y no envía nada a ningún servidor. Usamos tu nombre para hablarte y tu cumpleaños (si lo agregas) para felicitarte. Puedes borrarlo todo desde Ajustes.</p>
        </div>
        <button type="button" id="b-terminos" class="chk-row" role="checkbox" aria-checked="false">
          <span class="check" aria-hidden="true"></span>
          <span>Acepto los <a href="#/terminos">términos de uso y el aviso de privacidad</a>.</span>
        </button>
        <button type="submit" id="b-empezar" class="btn btn-primary btn-block" disabled>Empezar</button>
      </form>`,
    montar(raiz) {
      const nombre = raiz.querySelector('#b-nombre');
      const dia = raiz.querySelector('#b-dia');
      const mes = raiz.querySelector('#b-mes');
      const caja = raiz.querySelector('#b-terminos');
      const empezar = raiz.querySelector('#b-empezar');
      let acepto = false;

      const actualizar = () => {
        caja.setAttribute('aria-checked', String(acepto));
        caja.querySelector('.check').classList.toggle('on', acepto);
        caja.querySelector('.check').innerHTML = acepto ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' : '';
        empezar.disabled = !(acepto && nombre.value.trim());
      };
      nombre.addEventListener('input', actualizar);
      caja.addEventListener('click', (ev) => {
        if (ev.target.closest('a')) return;
        acepto = !acepto;
        actualizar();
      });
      raiz.querySelector('#form-bienvenida').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const errNombre = raiz.querySelector('#b-err-nombre');
        const errCumple = raiz.querySelector('#b-err-cumple');
        errNombre.hidden = errCumple.hidden = true;
        nombre.classList.remove('input-error');
        const n = nombre.value.trim();
        if (!n) { errNombre.textContent = 'Escribe tu nombre.'; errNombre.hidden = false; nombre.classList.add('input-error'); return; }
        if (!cumpleValido(dia.value, mes.value)) { errCumple.textContent = 'Elige día y mes de una fecha que exista.'; errCumple.hidden = false; return; }
        if (!acepto) return;
        const cumple = dia.value ? `${String(mes.value).padStart(2, '0')}-${String(dia.value).padStart(2, '0')}` : '';
        const ok = store.actualizar((s) => {
          s.perfil.nombre = n;
          s.perfil.cumple = cumple;
          s.perfil.kitsune = raiz.querySelector('#b-kitsune').value.trim();
          s.perfil.terminos = clave();
        });
        if (!ok) ctx.avisar('No se pudo guardar en este dispositivo.');
        ctx.ir('/inicio');
      });
      montarBienvenida(raiz);
      nombre.focus();
    }
  };
}
