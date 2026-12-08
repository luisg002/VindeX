// Arranque, rutas, menú, diálogos y avisos.
import * as store from './store.js';
import { esc } from './util.js';
import * as bienvenida from './ui/bienvenida.js';
import * as inicio from './ui/inicio.js';
import * as tareas from './ui/tareas.js';
import * as tareaForm from './ui/tarea-form.js';
import * as ajustes from './ui/ajustes.js';
import * as info from './ui/info.js';
import * as habitos from './ui/habitos.js';
import * as habitoForm from './ui/habito-form.js';
import * as eventos from './ui/eventos.js';
import * as eventoForm from './ui/evento-form.js';
import * as reportes from './ui/reportes.js';
import * as avisos from './avisos.js';
import * as petalos from './ui/petalos.js';

const app = document.getElementById('app');
const capa = document.getElementById('capa');
const zonaAvisos = document.getElementById('avisos');

const RUTAS = [
  { re: /^\/bienvenida$/, mod: bienvenida, publica: true },
  { re: /^\/terminos$/, mod: { vista: info.vistaTerminos }, publica: true },
  { re: /^\/inicio$/, mod: inicio },
  { re: /^\/tareas$/, mod: tareas },
  { re: /^\/tareas\/nueva$/, mod: tareaForm },
  { re: /^\/tareas\/editar\/([\w-]+)$/, mod: tareaForm },
  { re: /^\/ajustes$/, mod: ajustes },
  { re: /^\/info$/, mod: info },
  { re: /^\/habitos$/, mod: habitos },
  { re: /^\/habitos\/agregar$/, mod: { vista: habitos.vistaElegir } },
  { re: /^\/habitos\/nuevo(?:\/([\w-]+))?$/, mod: { vista: habitoForm.vistaNuevo } },
  { re: /^\/habitos\/editar\/([\w-]+)$/, mod: { vista: habitoForm.vistaEditar } },
  { re: /^\/eventos$/, mod: eventos },
  { re: /^\/eventos\/nuevo$/, mod: { vista: eventoForm.vistaNuevo } },
  { re: /^\/eventos\/editar\/([\w-]+)$/, mod: { vista: eventoForm.vistaEditar } },
  { re: /^\/reportes$/, mod: reportes },
  { re: /^\/reportes\/general$/, mod: { vista: reportes.vistaGeneral } },
  { re: /^\/reportes\/tareas$/, mod: { vista: reportes.vistaTareas } },
  { re: /^\/reportes\/eventos$/, mod: { vista: reportes.vistaEventos } },
  { re: /^\/reportes\/habitos$/, mod: { vista: reportes.vistaHabitos } }
];

const MENU = [
  ['/inicio', 'Inicio'], ['/tareas', 'Tareas'], ['/eventos', 'Eventos'], ['/habitos', 'Hábitos'],
  ['/reportes', 'Reportes'], ['/ajustes', 'Ajustes'], ['/info', 'Info']
];

let instalacion = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); instalacion = e; if (rutaActual() === '/ajustes') pintar(); });
window.addEventListener('appinstalled', () => { instalacion = null; });

const rutaActual = () => (location.hash.slice(1) || '/inicio');

export function ir(ruta, reemplazar = false) {
  if (reemplazar) location.replace('#' + ruta);
  else if (location.hash.slice(1) === ruta) pintar();
  else location.hash = ruta;
}

export function avisar(texto) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = texto;
  zonaAvisos.replaceChildren(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, 3200);
}

/** Diálogo de confirmación. Devuelve una promesa con true o false. */
export function confirmar({ titulo, texto, si = 'Aceptar', no = 'Cancelar', peligro = false }) {
  return new Promise((resolver) => {
    const previo = document.activeElement;
    capa.innerHTML = `<div class="overlay" data-cerrar></div>
      <div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t" aria-describedby="dlg-d">
        <div class="h2" id="dlg-t" style="margin-bottom:8px">${esc(titulo)}</div>
        <div class="body" id="dlg-d" style="margin-bottom:16px">${esc(texto)}</div>
        <div class="grid2"><button type="button" class="btn btn-secondary" data-no>${esc(no)}</button>
          <button type="button" class="btn ${peligro ? 'btn-danger-solid' : 'btn-primary'}" data-si>${esc(si)}</button></div>
      </div>`;
    const cerrar = (r) => { capa.innerHTML = ''; document.removeEventListener('keydown', tecla); if (previo && previo.focus) previo.focus(); resolver(r); };
    const tecla = (e) => { if (e.key === 'Escape') cerrar(false); };
    document.addEventListener('keydown', tecla);
    capa.querySelector('[data-no]').addEventListener('click', () => cerrar(false));
    capa.querySelector('[data-si]').addEventListener('click', () => cerrar(true));
    capa.querySelector('[data-cerrar]').addEventListener('click', () => cerrar(false));
    capa.querySelector('[data-no]').focus();
  });
}

async function borrarDatos() {
  const si = await confirmar({
    titulo: '¿Borrar todos tus datos?',
    texto: 'Se borrarán tus tareas, eventos, hábitos y tu perfil de este dispositivo. No se puede deshacer.',
    si: 'Sí, borrar', peligro: true
  });
  if (!si) return;
  store.borrarTodo();
  capa.innerHTML = '';
  avisar('Se borraron tus datos');
  ir('/bienvenida');
}

function abrirMenu() {
  const previo = document.activeElement;
  const actual = rutaActual();
  capa.innerHTML = `<div class="overlay" data-cerrar></div>
    <nav class="drawer" aria-label="Menú principal">
      <div class="brand" style="margin-bottom:18px">VindeX</div>
      ${MENU.map(([r, n]) => `<button type="button" class="navitem${actual === r ? ' on' : ''}" data-ruta="${r}"${actual === r ? ' aria-current="page"' : ''}>${n}</button>`).join('')}
      <div style="flex:1"></div>
      <div class="navsep"></div>
      <button type="button" class="navitem" data-borrar style="color:#FFB3CF">Borrar mis datos</button>
    </nav>`;
  const cerrar = () => { capa.innerHTML = ''; document.removeEventListener('keydown', tecla); if (previo && previo.focus) previo.focus(); };
  const tecla = (e) => { if (e.key === 'Escape') cerrar(); };
  document.addEventListener('keydown', tecla);
  capa.querySelector('[data-cerrar]').addEventListener('click', cerrar);
  capa.querySelectorAll('[data-ruta]').forEach((b) => b.addEventListener('click', () => { cerrar(); ir(b.dataset.ruta); }));
  capa.querySelector('[data-borrar]').addEventListener('click', () => { cerrar(); borrarDatos(); });
  (capa.querySelector('[aria-current]') || capa.querySelector('.navitem')).focus();
}

function contexto(params) {
  return {
    params, estado: store.obtener(), ir, avisar, confirmar, repintar: () => pintar(true), borrarDatos,
    puedeInstalar: () => !!instalacion,
    instalar: async () => {
      if (!instalacion) return;
      instalacion.prompt();
      await instalacion.userChoice;
      instalacion = null;
      pintar(true);
    }
  };
}

function pintar(conservar = false) {
  const ruta = rutaActual();
  let hallada = null; let coincidencia = null;
  for (const r of RUTAS) { coincidencia = ruta.match(r.re); if (coincidencia) { hallada = r; break; } }
  if (!hallada) return ir('/inicio', true);
  const perfil = store.obtener().perfil;
  if (!hallada.publica && !perfil.terminos) return ir('/bienvenida', true);
  if (hallada.mod === bienvenida && perfil.terminos) return ir('/inicio', true);

  const ctx = contexto(coincidencia.slice(1));
  const v = hallada.mod.vista(ctx);
  if (v.redirigir) return ir(v.redirigir, true);
  const y = conservar ? window.scrollY : 0;
  capa.innerHTML = '';
  app.innerHTML = `<main class="screen">${v.html}</main>`;
  document.title = `${v.titulo} · VindeX`;
  app.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => ir(b.dataset.ir)));
  app.querySelectorAll('[data-act="menu"]').forEach((b) => b.addEventListener('click', abrirMenu));
  petalos.sincronizar(perfil.ajustes.adornos !== false);
  if (v.montar) v.montar(app, ctx);
  window.scrollTo(0, y);
}

window.addEventListener('hashchange', () => pintar());
if (!store.seGuardo()) avisar('Tu navegador no permite guardar datos.');
pintar();
avisos.iniciar(avisar);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
