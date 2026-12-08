// Reglas de negocio puras (sin pantalla). Ver docs/Analisis-Requerimientos.md, sección 5.
import { diasEntre, diasDelMes, partes, clave, sumarDias, restarMinutos, minutosEntre, MESES_CORTOS } from './util.js';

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

// ---------------------------------------------------------------- Hábitos (RF-04)

export const NOMBRES_DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const LETRAS_DIA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

/** Plantillas de hábitos (propuesta). Los días van de 0 (domingo) a 6 (sábado). */
export const PLANTILLAS = [
  { id: 'leer', nombre: 'Leer un libro', dias: [0, 1, 2, 3, 4, 5, 6], minutos: 20, hora: '20:00' },
  { id: 'ejercicio', nombre: 'Hacer ejercicio', dias: [1, 3, 5], minutos: 45, hora: '07:00' },
  { id: 'meditar', nombre: 'Meditar', dias: [0, 1, 2, 3, 4, 5, 6], minutos: 10, hora: '08:00' },
  { id: 'estudiar', nombre: 'Estudiar', dias: [1, 2, 3, 4, 5], minutos: 60, hora: '17:00' }
];

const diaSemana = (k) => {
  const { a, m, d } = partes(k);
  return new Date(a, m - 1, d).getDay();
};

/** ¿Le toca al hábito en esa fecha? Respeta los días elegidos, el inicio y el fin. */
export function tocaEn(h, fecha) {
  if (h.inicio && fecha < h.inicio) return false;
  if (h.fin && fecha > h.fin) return false;
  return h.dias.includes(diaSemana(fecha));
}

export const cumplidoEn = (h, fecha) => h.cumplidos.includes(fecha);

/**
 * Racha (RN-03): días programados consecutivos cumplidos.
 * Los días que no tocan no la rompen. Hoy sin cumplir todavía no la rompe.
 */
export function racha(h, hoy) {
  let n = 0;
  let k = hoy;
  for (let i = 0; i < 800; i++) {
    if (h.inicio && k < h.inicio) break;
    if (tocaEn(h, k)) {
      if (cumplidoEn(h, k)) n++;
      else if (k !== hoy) break;
    }
    k = sumarDias(k, -1);
  }
  return n;
}

/** Racha en peligro (RN-12): hay racha, hoy toca y todavía no se marca. */
export function rachaEnPeligro(h, hoy) {
  return tocaEn(h, hoy) && !cumplidoEn(h, hoy) && racha(h, hoy) > 0;
}

export function habitosDeHoy(habitos, hoy) {
  return habitos.filter((h) => tocaEn(h, hoy));
}

export function avanceHoy(habitos, hoy) {
  const lista = habitosDeHoy(habitos, hoy);
  return { hechos: lista.filter((h) => cumplidoEn(h, hoy)).length, total: lista.length };
}

export function textoRacha(h, hoy) {
  const n = racha(h, hoy);
  if (n === 0) return 'Sin racha. ¡Empieza hoy!';
  return `Racha de ${n} ${n === 1 ? 'día' : 'días'}`;
}

/** Texto de los días elegidos: "Todos los días", "De lunes a viernes" o la lista. */
export function textoDias(dias) {
  const d = [...dias].sort((a, b) => a - b);
  if (d.length === 7) return 'Todos los días';
  if (d.join() === '1,2,3,4,5') return 'De lunes a viernes';
  if (d.join() === '0,6') return 'Fines de semana';
  const n = d.map((x) => NOMBRES_DIA[x]);
  return n.length === 1 ? `Los ${n[0]}` : `${n.slice(0, -1).join(', ')} y ${n[n.length - 1]}`;
}

export function validarHabito(d) {
  const e = {};
  const nombre = (d.nombre || '').trim();
  if (!nombre) e.nombre = 'Escribe el nombre del hábito.';
  else if (nombre.length > 100) e.nombre = 'Máximo 100 caracteres.'; // RN-04
  if (!d.dias || d.dias.length === 0) e.dias = 'Elige al menos un día.';
  const min = Number(d.minutos);
  if (d.minutos !== '' && d.minutos != null && (!Number.isInteger(min) || min < 1 || min > 600)) e.minutos = 'Entre 1 y 600 minutos.';
  if (!d.inicio) e.inicio = 'Elige la fecha de inicio.';
  if (d.inicio && d.fin && d.fin < d.inicio) e.fin = 'El fin no puede ser anterior al inicio.'; // RN-13
  return e;
}

// ---------------------------------------------------------------- Eventos y avisos (RF-02, RF-03)

export const AVISOS = {
  '1h': { min: 60, texto: '1 hora' },
  '1d': { min: 1440, texto: '1 día' },
  '3d': { min: 4320, texto: '3 días' },
  '1w': { min: 10080, texto: '1 semana' }
};

/** RN-08: predeterminados 1 día y 1 hora; importante suma 3 días. */
export const avisosPorDefecto = (importante) => (importante ? ['3d', '1d', '1h'] : ['1d', '1h']);

export function validarEvento(d) {
  const e = {};
  const titulo = (d.titulo || '').trim();
  if (!titulo) e.titulo = 'Escribe un título.';
  else if (titulo.length > 100) e.titulo = 'Máximo 100 caracteres.';
  if (!d.fechaInicio || !d.horaInicio) e.inicio = 'Elige la fecha y la hora de inicio.'; // RN-05
  const finParcial = (d.fechaFin && !d.horaFin) || (!d.fechaFin && d.horaFin);
  if (finParcial) e.fin = 'Completa la fecha y la hora del fin, o déjalas vacías.';
  else if (d.fechaFin && d.fechaInicio && d.horaInicio && `${d.fechaFin}T${d.horaFin}` < `${d.fechaInicio}T${d.horaInicio}`) e.fin = 'El fin no puede ser anterior al inicio.'; // RN-13
  return e;
}

/** 'pasado' | 'pronto' (hoy o en los próximos 2 días) | 'proximo'. */
export function estadoEvento(ev, ahora) {
  const fin = ev.fin || ev.inicio;
  if (fin < ahora) return 'pasado';
  const dias = diasEntre(ahora.slice(0, 10), ev.inicio.slice(0, 10));
  return dias <= DIAS_POR_VENCER ? 'pronto' : 'proximo';
}

export const ordenarEventos = (lista) => [...lista].sort((a, b) => (a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0));

export function marcasEventos(eventos, a, m) {
  const marcas = {};
  const pref = `${a}-${String(m).padStart(2, '0')}-`;
  for (const ev of eventos) if (ev.inicio.startsWith(pref)) marcas[ev.inicio.slice(0, 10)] = { late: false };
  return marcas;
}

const DIAS_CORTO = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
/** "Hoy", "Mañana", "Ayer" o "sáb 26 dic". */
export function textoFecha(k, hoy) {
  const d = diasEntre(hoy, k);
  if (d === 0) return 'Hoy';
  if (d === 1) return 'Mañana';
  if (d === -1) return 'Ayer';
  const p = partes(k);
  return `${DIAS_CORTO[new Date(p.a, p.m - 1, p.d).getDay()]} ${p.d} ${MESES_CORTOS[p.m - 1]}`;
}

function cuando(min) {
  if (min < 1) return 'ahora';
  if (min < 60) return `en ${min} ${min === 1 ? 'minuto' : 'minutos'}`;
  if (min < 1440) { const h = Math.round(min / 60); return `en ${h} ${h === 1 ? 'hora' : 'horas'}`; }
  const d = Math.round(min / 1440);
  return `en ${d} ${d === 1 ? 'día' : 'días'}`;
}

/**
 * Avisos que ya tocan y todavía no se han mostrado (RF-03).
 * Devuelve [{ clave, titulo, texto }]. Los avisos de eventos ya empezados no se muestran.
 */
export function avisosPendientes(estado, ahora, dados = []) {
  if (!estado.perfil.ajustes.avisos) return [];
  const yaDados = new Set(dados);
  const salida = [];
  for (const ev of estado.eventos) {
    if (ev.inicio <= ahora) continue;
    for (const tipo of ev.avisos || []) {
      const def = AVISOS[tipo];
      const k = `e|${ev.id}|${tipo}`;
      if (!def || yaDados.has(k)) continue;
      if (restarMinutos(ev.inicio, def.min) <= ahora) {
        salida.push({ clave: k, titulo: 'Evento próximo', texto: `${ev.titulo} empieza ${cuando(minutosEntre(ahora, ev.inicio))}.` });
      }
    }
  }
  const hoyK = ahora.slice(0, 10);
  for (const h of estado.habitos) {
    if (!h.aviso || !h.hora) continue;
    const k = `h|${h.id}|${hoyK}`;
    if (yaDados.has(k) || !tocaEn(h, hoyK) || cumplidoEn(h, hoyK)) continue;
    if (`${hoyK}T${h.hora}` <= ahora) salida.push({ clave: k, titulo: 'Es hora de tu hábito', texto: `${h.nombre}${h.minutos ? ` · ${h.minutos} min` : ''}` });
  }
  return salida;
}

// ---------------------------------------------------------------- Reportes (RF-06)

const claveMes = (a, m) => `${a}-${String(m).padStart(2, '0')}`;

/** RN-07: felicitación, ánimo o apoyo según el porcentaje de cumplimiento. */
export function mensajeCumplimiento(pct) {
  if (pct === null) return 'Todavía no hay hábitos que medir este mes.';
  if (pct >= 80) return '¡Qué constancia! Vas muy bien, sigue así.';
  if (pct >= 50) return 'Vas por buen camino. Un pequeño empujón y lo logras.';
  return 'No pasa nada: cada día es una nueva oportunidad para retomar el ritmo.';
}

/** Cumplimiento de hábitos de un mes (RN-06): días cumplidos entre días programados. */
export function cumplimientoMes(habitos, a, m, hoy) {
  const primero = `${claveMes(a, m)}-01`;
  const ultimo = `${claveMes(a, m)}-${String(diasDelMes(a, m)).padStart(2, '0')}`;
  const tope = hoy < ultimo ? hoy : ultimo;
  let hechosT = 0;
  let posiblesT = 0;
  const porHabito = [];
  let mejor = { dias: 0, nombre: '' };
  for (const h of habitos) {
    let hechos = 0;
    let posibles = 0;
    let corrida = 0;
    let mejorH = 0;
    for (let k = primero; k <= tope; k = sumarDias(k, 1)) {
      if (!tocaEn(h, k)) continue;
      posibles++;
      if (cumplidoEn(h, k)) { hechos++; corrida++; mejorH = Math.max(mejorH, corrida); } else corrida = 0;
    }
    if (posibles === 0) continue;
    hechosT += hechos;
    posiblesT += posibles;
    if (mejorH > mejor.dias) mejor = { dias: mejorH, nombre: h.nombre };
    porHabito.push({ habito: h, hechos, posibles, pct: Math.round((hechos / posibles) * 100), mejorRacha: mejorH });
  }
  porHabito.sort((x, y) => y.pct - x.pct);
  const pct = posiblesT ? Math.round((hechosT / posiblesT) * 100) : null;
  return { pct, hechos: hechosT, posibles: posiblesT, porHabito, mejorRacha: mejor };
}

/** Tareas del mes (por fecha límite): hechas, vencidas y próximas. */
export function reporteTareasMes(tareas, a, m, hoy) {
  const del = tareas.filter((t) => t.limite && t.limite.startsWith(claveMes(a, m) + '-'));
  const hechas = del.filter((t) => t.hecha);
  const vencidas = ordenarTareas(del.filter((t) => !t.hecha && t.limite < hoy));
  const proximas = del.filter((t) => !t.hecha && t.limite >= hoy);
  return { total: del.length, hechas: hechas.length, vencidas, proximas: proximas.length };
}

/** Eventos del mes (por fecha de inicio): ya pasaron y por venir. */
export function reporteEventosMes(eventos, a, m, ahora) {
  const del = ordenarEventos(eventos.filter((e) => e.inicio.startsWith(claveMes(a, m) + '-')));
  const pasaron = del.filter((e) => (e.fin || e.inicio) < ahora).reverse();
  const porVenir = del.filter((e) => (e.fin || e.inicio) >= ahora);
  return { total: del.length, pasaron, porVenir };
}

/** Primer mes con datos (para limitar el selector). Si no hay datos, el mes actual. */
export function primerMesConDatos(estado, hoy) {
  const fechas = [
    ...estado.tareas.map((t) => t.limite || t.inicio),
    ...estado.eventos.map((e) => e.inicio),
    ...estado.habitos.map((h) => h.inicio)
  ].filter(Boolean).map((f) => f.slice(0, 7));
  const menor = fechas.length ? fechas.sort()[0] : hoy.slice(0, 7);
  const [a, m] = menor.split('-').map(Number);
  return { a, m };
}

// ---------------------------------------------------------------- Extra de cierre: kitsune (RF-10)
export const MAX_COLAS = 9;

/** Número de colas (1 a 9): la racha vigente más larga entre los hábitos, con un mínimo de 1. */
export function colasKitsune(habitos, hoy) {
  const mejor = habitos.reduce((a, h) => Math.max(a, racha(h, hoy)), 0);
  return Math.min(MAX_COLAS, Math.max(1, mejor));
}

/**
 * Estado de ánimo del kitsune según lo que pasa hoy:
 * atento (hay algo urgente o una racha en peligro), celebrando (todos los hábitos de hoy hechos),
 * dormido (hay datos pero hoy no hay nada pendiente) o contento.
 */
export function estadoKitsune(estado, hoy) {
  const g = agruparTareas(estado.tareas, hoy);
  const urgentes = g.vencidas.length + g.porVencer.filter((t) => t.limite === hoy).length;
  const deHoy = habitosDeHoy(estado.habitos, hoy);
  const pendientes = deHoy.filter((h) => !cumplidoEn(h, hoy));
  if (urgentes > 0 || pendientes.some((h) => rachaEnPeligro(h, hoy))) return 'atento';
  if (deHoy.length > 0 && pendientes.length === 0) return 'celebrando';
  const hayDatos = estado.tareas.length + estado.eventos.length + estado.habitos.length > 0;
  if (hayDatos && deHoy.length === 0) return 'dormido';
  return 'contento';
}

export function mensajeKitsune(estado, nombre) {
  return {
    contento: `¡Hola! ${nombre} está feliz de verte. Vas muy bien hoy.`,
    atento: `${nombre} te mira atento: hay algo que no conviene dejar para después.`,
    celebrando: `¡Lo lograste! ${nombre} celebra que cumpliste tus hábitos de hoy.`,
    dormido: `${nombre} duerme tranquilo. Hoy no hay nada pendiente.`
  }[estado];
}
