// Reglas de negocio puras (sin pantalla). Ver docs/Analisis-Requerimientos.md, sección 5.
import { diasEntre, diasDelMes, partes, clave, MESES_CORTOS } from './util.js';

export const PRIORIDADES = ['baja', 'media', 'alta'];
export const DIAS_POR_VENCER = 2; // RN-14

/** 'hecha' | 'vencida' | 'porVencer' | 'pendiente' (RN-01 y RN-14). */
export function estadoTarea(t, hoy) {
  if (t.hecha) return 'hecha';
  if (!t.limite) return 'pendiente';
  const d = diasEntre(hoy, t.limite);
  if (d < 0) return 'vencida';
  if (d <= DIAS_POR_VENCER) return 'porVencer';
  return 'pendiente';
}

/** Orden: por fecha límite (las que no tienen, al final) y luego por prioridad. */
export function ordenarTareas(lista) {
  const peso = { alta: 0, media: 1, baja: 2 };
  return [...lista].sort((a, b) => {
    if (a.limite !== b.limite) {
      if (!a.limite) return 1;
      if (!b.limite) return -1;
      return a.limite < b.limite ? -1 : 1;
    }
    return peso[a.prioridad] - peso[b.prioridad];
  });
}

export function agruparTareas(tareas, hoy) {
  const g = { vencidas: [], porVencer: [], pendientes: [], hechas: [] };
  for (const t of ordenarTareas(tareas)) {
    const e = estadoTarea(t, hoy);
    if (e === 'vencida') g.vencidas.push(t);
    else if (e === 'porVencer') g.porVencer.push(t);
    else if (e === 'hecha') g.hechas.push(t);
    else g.pendientes.push(t);
  }
  return g;
}

export function resumenTareas(tareas, hoy) {
  const g = agruparTareas(tareas, hoy);
  return {
    hechas: g.hechas.length,
    vencidas: g.vencidas.length,
    proximas: g.porVencer.length + g.pendientes.length,
    total: tareas.length
  };
}

/** Texto corto sobre la fecha límite de una tarea. */
export function textoLimite(t, hoy) {
  if (t.hecha) return 'Completada';
  if (!t.limite) return 'Sin fecha límite';
  const d = diasEntre(hoy, t.limite);
  if (d < -1) return `Venció hace ${-d} días`;
  if (d === -1) return 'Venció ayer';
  if (d === 0) return 'Vence hoy';
  if (d === 1) return 'Vence mañana';
  if (d <= 7) return `Vence en ${d} días`;
  const { m, d: dia } = partes(t.limite);
  return `Vence el ${dia} ${MESES_CORTOS[m - 1]}`;
}

/** Valida los datos de una tarea. Devuelve un objeto con los errores (vacío si todo está bien). */
export function validarTarea(d) {
  const e = {};
  const titulo = (d.titulo || '').trim();
  if (!titulo) e.titulo = 'Escribe un título.';
  else if (titulo.length > 100) e.titulo = 'Máximo 100 caracteres.'; // RN-04
  if (d.inicio && d.limite && d.limite < d.inicio) e.limite = 'La fecha límite no puede ser anterior al inicio.'; // RN-13
  if (!PRIORIDADES.includes(d.prioridad)) e.prioridad = 'Elige una prioridad.';
  return e;
}

/** Marcas del calendario para un mes: { 'AAAA-MM-DD': { late } }. */
export function marcasMes(tareas, a, m, hoy) {
  const marcas = {};
  const pref = `${a}-${String(m).padStart(2, '0')}-`;
  for (const t of tareas) {
    if (!t.limite || !t.limite.startsWith(pref)) continue;
    const prev = marcas[t.limite] || { late: false };
    prev.late = prev.late || (!t.hecha && t.limite < hoy);
    marcas[t.limite] = prev;
  }
  return marcas;
}

/** Semanas del mes (domingo primero). Cada celda: { k, d, fuera }. */
export function semanasDelMes(a, m) {
  const primero = new Date(a, m - 1, 1).getDay();
  const celdas = [];
  const totalPrev = diasDelMes(m === 1 ? a - 1 : a, m === 1 ? 12 : m - 1);
  for (let i = primero - 1; i >= 0; i--) {
    const am = m === 1 ? a - 1 : a;
    const mm = m === 1 ? 12 : m - 1;
    celdas.push({ k: clave(new Date(am, mm - 1, totalPrev - i)), d: totalPrev - i, fuera: true });
  }
  const n = diasDelMes(a, m);
  for (let d = 1; d <= n; d++) celdas.push({ k: clave(new Date(a, m - 1, d)), d, fuera: false });
  let extra = 1;
  while (celdas.length % 7 !== 0) {
    celdas.push({ k: clave(new Date(a, m, extra)), d: extra, fuera: true });
    extra++;
  }
  return celdas;
}

/** Cumpleaños guardado como "MM-DD". */
export function cumpleHoy(perfil, hoy) {
  return !!perfil.cumple && perfil.cumple === hoy.slice(5);
}

export function cumpleValido(dia, mes) {
  if (!dia && !mes) return true;
  if (!dia || !mes) return false;
  const max = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][Number(mes) - 1];
  return Number(dia) >= 1 && Number(dia) <= max;
}
