// Extra de cierre (RF-10): el kitsune animado. Cuadros en assets/kitsune/.
import { esc } from '../util.js';
import { MAX_COLAS, mensajeKitsune } from '../models.js';
import { lluvia } from './petalos.js';

export const NOMBRE_PREDETERMINADO = 'Kitsune';
export const nombreKitsune = (perfil) => (perfil.kitsune || '').trim() || NOMBRE_PREDETERMINADO;
export const kitsuneActivo = (perfil) => perfil.ajustes.kitsune !== false;
const RUTA = './assets/kitsune/';
const sinMovimiento = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cada estado es una lista de [conjunto, cuadro, milisegundos]
const ESTADOS = {
  contento: { seq: [['animo', 8, 2800], ['animo', 9, 900]], vuelta: true },
  atento: { seq: [['animo', 1, 2000], ['animo', 7, 450]], vuelta: true },
  celebrando: {
    seq: [['animo', 1, 350], ['animo', 2, 130], ['animo', 3, 130], ['animo', 4, 150], ['animo', 5, 130], ['animo', 6, 130], ['animo', 7, 170], ['animo', 8, 700]],
    vuelta: true
  },
  dormido: { seq: [['dormido', 4, 1000], ['dormido', 5, 1000]], vuelta: true, zzz: true },
  despertar: {
    seq: [['despertar', 1, 1400], ['despertar', 2, 600], ['despertar', 3, 500], ['despertar', 4, 600], ['despertar', 5, 700], ['despertar', 6, 350], ['despertar', 7, 600], ['despertar', 8, 350], ['despertar', 9, 900]],
    vuelta: false
  },
  cerezo: {
    seq: [['cerezo', 1, 900], ['cerezo', 2, 900], ['cerezo', 3, 900], ['cerezo', 4, 800], ['cerezo', 5, 900], ['cerezo', 6, 1100], ['cerezo', 7, 1100], ['cerezo', 8, 1100], ['cerezo', 9, 2200]],
    vuelta: true
  }
};

const url = (c, n) => `${RUTA}${c}-${n}.webp`;
const precargadas = new Set();
function precargar(seq) {
  return Promise.all(seq.map(([c, n]) => new Promise((ok) => {
    const u = url(c, n);
    if (precargadas.has(u)) return ok();
    const i = new Image();
    i.onload = i.onerror = () => { precargadas.add(u); ok(); };
    i.src = u;
  })));
}

let ficha = 0; // cambia cada vez que se inicia otra animación, para detener la anterior
let despertado = false; // el kitsune se despierta una vez cada vez que se abre la app

/** Primer cuadro de un estado (para el HTML inicial). */
export const primerCuadro = (estado) => url(ESTADOS[estado].seq[0][0], ESTADOS[estado].seq[0][1]);

/**
 * Reproduce una animación sobre una imagen.
 * Termina sola si la imagen sale de la pantalla. `luego` es el estado al que pasa después de uno que no se repite.
 */
export function reproducir(img, estado, luego) {
  const mia = ++ficha;
  const e = ESTADOS[estado];
  const zzz = img.parentElement && img.parentElement.querySelector('.zzz');
  if (zzz) zzz.classList.toggle('on', !!e.zzz && !sinMovimiento());
  if (sinMovimiento()) { img.src = primerCuadro(estado); return; }
  precargar(e.seq).then(() => {
    let i = 0;
    const paso = () => {
      if (mia !== ficha || !img.isConnected) return;
      const [c, n, ms] = e.seq[i];
      img.src = url(c, n);
      i++;
      if (i >= e.seq.length) {
        if (e.vuelta) i = 0;
        else { setTimeout(() => { if (mia === ficha && img.isConnected && luego) reproducir(img, luego); }, ms); return; }
      }
      setTimeout(paso, ms);
    };
    paso();
  });
}

/** Tarjeta del kitsune para Inicio: imagen que se toca, nombre y mensaje. */
export function tarjetaInicio(estado, nombre) {
  return `<section class="kitsune-card" aria-label="Tu kitsune">
    <button type="button" class="kitsune-btn" data-kitsune aria-label="Saludar a ${esc(nombre)}">
      <img src="${primerCuadro(estado)}" alt="" width="156" height="156"><span class="zzz" aria-hidden="true">z z z</span>
    </button>
    <div class="burbuja"><strong>${esc(nombre)}</strong><p data-kitsune-msg>${esc(mensajeKitsune(estado, nombre))}</p></div>
  </section>`;
}

/** Pone en marcha la tarjeta de Inicio. */
export function montarInicio(raiz, estado, nombre) {
  const img = raiz.querySelector('[data-kitsune] img');
  const msg = raiz.querySelector('[data-kitsune-msg]');
  if (!img) return;
  const inicial = despertado || sinMovimiento() ? estado : 'despertar';
  despertado = true;
  reproducir(img, inicial, estado);
  raiz.querySelector('[data-kitsune]').addEventListener('click', () => {
    msg.textContent = `¡${nombre} te saluda!`;
    lluvia();
    reproducir(img, 'celebrando');
    setTimeout(() => { if (img.isConnected) { msg.textContent = mensajeKitsune(estado, nombre); reproducir(img, estado); } }, 2600);
  });
}

/** Escena de la bienvenida: el kitsune pasea bajo el cerezo. */
export function escenaBienvenida() {
  return `<div class="kitsune-escena"><img data-kitsune-cerezo src="${primerCuadro('cerezo')}" alt="Un kitsune pasea bajo un cerezo" width="150" height="150"></div>`;
}
export function montarBienvenida(raiz) {
  const img = raiz.querySelector('[data-kitsune-cerezo]');
  if (img) reproducir(img, 'cerezo');
}

/** Tarjeta de colas para Hábitos: una cola por día de racha, hasta nueve. */
export function tarjetaColas(colas, nombre) {
  const n = Math.min(MAX_COLAS, Math.max(1, colas));
  return `<section class="kitsune-card" aria-label="Colas de tu kitsune">
    <img src="${url('colas', n)}" alt="" width="124" height="124">
    <div class="burbuja"><strong>${esc(nombre)} tiene ${n} ${n === 1 ? 'cola' : 'colas'}</strong><p>Cada día de racha le da una cola. Con 9, ¡nueve colas!</p></div>
  </section>`;
}

/** Versión pequeña para otras pantallas: el kitsune con un comentario sobre lo que se ve ahí. */
export function tarjetaMini(animo, nombre, texto) {
  return `<section class="kitsune-card kitsune-mini" aria-label="${esc(nombre)} comenta">
    <span class="kitsune-btn"><img data-kitsune-mini="${animo}" src="${primerCuadro(animo)}" alt="" width="92" height="92"><span class="zzz" aria-hidden="true">z z z</span></span>
    <div class="burbuja"><p>${esc(texto)}</p></div>
  </section>`;
}
export function montarMini(raiz) {
  const img = raiz.querySelector('[data-kitsune-mini]');
  if (img) reproducir(img, img.dataset.kitsuneMini);
}
