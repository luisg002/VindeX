import * as store from '../store.js';
import { barra, petalos } from './comun.js';
import { esc } from '../util.js';
import { cumpleValido } from '../models.js';
import { opcionesCumple } from './bienvenida.js';
import { permisoNotificaciones, pedirPermiso } from '../avisos.js';

const interruptor = (id, titulo, detalle, on) => `<div class="card row between" style="padding:10px 16px">
  <div><div id="${id}-et" style="font-size:15px;font-weight:800">${titulo}</div><div class="small">${detalle}</div></div>
  <button type="button" id="${id}" class="switch${on ? ' on' : ''}" role="switch" aria-checked="${on}" aria-labelledby="${id}-et"></button>
</div>`;

export function vista(ctx) {
  const p = ctx.estado.perfil;
  const [mm = '', dd = ''] = p.cumple ? p.cumple.split('-') : [];
  const o = opcionesCumple(dd ? Number(dd) : '', mm ? Number(mm) : '');
  return {
    titulo: 'Ajustes',
    html: `${petalos(p.ajustes.adornos)}
      ${barra('Ajustes')}
      <form id="form-ajustes" class="col" style="gap:14px" novalidate>
        <div class="field"><label for="a-nombre">Tu nombre</label>
          <input id="a-nombre" class="input" type="text" maxlength="40" value="${esc(p.nombre)}"><div class="err" id="a-err-nombre" hidden></div></div>
        <div class="field"><span class="lbl" id="a-cumple-et">Tu cumpleaños <span class="muted" style="font-weight:400">(opcional)</span></span>
          <div class="grid2" role="group" aria-labelledby="a-cumple-et">
            <select id="a-dia" class="input" aria-label="Día">${o.dias}</select>
            <select id="a-mes" class="input" aria-label="Mes">${o.meses}</select>
          </div><div class="err" id="a-err-cumple" hidden></div></div>
        ${interruptor('a-avisos', 'Avisos', 'Eventos y hábitos', p.ajustes.avisos)}
        <div id="a-notif" class="small muted" style="margin:-6px 4px 0" ${permisoNotificaciones() === 'no-disponible' ? 'hidden' : ''}>${{
          granted: 'Notificaciones del navegador: permitidas.',
          denied: 'Notificaciones bloqueadas en tu navegador: los avisos se verán dentro de la app.',
          default: 'Para recibir notificaciones, permite el aviso del navegador al guardar.'
        }[permisoNotificaciones()] || ''}</div>
        ${interruptor('a-adornos', 'Pétalos de fondo', 'Adorno en las pantallas', p.ajustes.adornos)}
        ${interruptor('a-kitsune', 'Kitsune', 'Tu compañero animado', p.ajustes.kitsune !== false)}
        <div class="field"><label for="a-kitsune-nombre">Nombre de tu kitsune</label>
          <input id="a-kitsune-nombre" class="input" type="text" maxlength="20" placeholder="Kitsune" value="${esc(p.kitsune || '')}"></div>
        <button type="submit" class="btn btn-primary btn-block">Guardar</button>
      </form>
      <button type="button" id="a-instalar" class="btn btn-secondary btn-block" ${ctx.puedeInstalar() ? '' : 'hidden'}>Instalar VindeX en este dispositivo</button>
      <p class="small muted" id="a-instalar-nota" ${ctx.puedeInstalar() ? 'hidden' : ''} style="margin:0">Para instalar la app, usa la opción "Agregar a la pantalla de inicio" o "Instalar" del menú de tu navegador.</p>
      <button type="button" id="a-borrar" class="btn btn-danger btn-block">Borrar mis datos</button>`,
    montar(raiz) {
      const sw = (id) => raiz.querySelector(id);
      ['#a-avisos', '#a-adornos', '#a-kitsune'].forEach((id) => sw(id).addEventListener('click', () => {
        const on = sw(id).getAttribute('aria-checked') !== 'true';
        sw(id).setAttribute('aria-checked', String(on));
        sw(id).classList.toggle('on', on);
      }));
      sw('#form-ajustes').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const nombre = sw('#a-nombre').value.trim();
        const eN = sw('#a-err-nombre'); const eC = sw('#a-err-cumple');
        eN.hidden = eC.hidden = true;
        if (!nombre) { eN.textContent = 'Escribe tu nombre.'; eN.hidden = false; return; }
        const dia = sw('#a-dia').value; const mes = sw('#a-mes').value;
        if (!cumpleValido(dia, mes)) { eC.textContent = 'Elige día y mes de una fecha que exista.'; eC.hidden = false; return; }
        const ok = store.actualizar((s) => {
          s.perfil.nombre = nombre;
          s.perfil.cumple = dia ? `${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}` : '';
          s.perfil.ajustes.avisos = sw('#a-avisos').getAttribute('aria-checked') === 'true';
          s.perfil.ajustes.adornos = sw('#a-adornos').getAttribute('aria-checked') === 'true';
          s.perfil.ajustes.kitsune = sw('#a-kitsune').getAttribute('aria-checked') === 'true';
          s.perfil.kitsune = sw('#a-kitsune-nombre').value.trim();
        });
        if (sw('#a-avisos').getAttribute('aria-checked') === 'true') pedirPermiso();
        ctx.avisar(ok ? 'Ajustes guardados' : 'No se pudo guardar en este dispositivo.');
        ctx.repintar();
      });
      sw('#a-instalar').addEventListener('click', () => ctx.instalar());
      sw('#a-borrar').addEventListener('click', () => ctx.borrarDatos());
    }
  };
}
