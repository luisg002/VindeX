// Almacenamiento: todo el estado vive en una sola clave de localStorage (ver docs/Diseno.md, sección 5).
const CLAVE = 'vindex';

export function estadoInicial() {
  return {
    version: 1,
    perfil: { nombre: '', cumple: '', terminos: '', kitsune: '', ajustes: { avisos: true, adornos: true, kitsune: true } },
    tareas: [],
    eventos: [],
    habitos: [],
    notas: '',
    avisosDados: []
  };
}

let estado = cargar();
let guardadoOk = true;

function cargar() {
  const base = estadoInicial();
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return base;
    const d = JSON.parse(crudo);
    if (!d || typeof d !== 'object') return base;
    return {
      ...base,
      ...d,
      perfil: { ...base.perfil, ...d.perfil, ajustes: { ...base.perfil.ajustes, ...(d.perfil && d.perfil.ajustes) } },
      tareas: Array.isArray(d.tareas) ? d.tareas : [],
      eventos: Array.isArray(d.eventos) ? d.eventos : [],
      habitos: Array.isArray(d.habitos) ? d.habitos : []
    };
  } catch {
    return base;
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
    guardadoOk = true;
  } catch {
    guardadoOk = false;
  }
  return guardadoOk;
}

export const obtener = () => estado;
export const seGuardo = () => guardadoOk;

/** Cambia el estado con una función y lo guarda. Devuelve true si se pudo guardar. */
export function actualizar(fn) {
  fn(estado);
  return guardar();
}

/** Borra todos los datos (RN-10). */
export function borrarTodo() {
  estado = estadoInicial();
  try {
    localStorage.removeItem(CLAVE);
    guardadoOk = true;
  } catch {
    guardadoOk = false;
  }
  return guardadoOk;
}
