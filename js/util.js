// Utilidades de fechas y texto. Las fechas se guardan como "AAAA-MM-DD" (hora local).
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export const pad = (n) => String(n).padStart(2, '0');

export function clave(fecha = new Date()) {
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}`;
}

export function claveDe(a, m, d) {
  return `${a}-${pad(m)}-${pad(d)}`;
}

export function partes(k) {
  const [a, m, d] = k.split('-').map(Number);
  return { a, m, d };
}

/** Días entre dos claves (b - a), sin problemas de horario de verano. */
export function diasEntre(a, b) {
  const x = partes(a);
  const y = partes(b);
  return Math.round((Date.UTC(y.a, y.m - 1, y.d) - Date.UTC(x.a, x.m - 1, x.d)) / 86400000);
}

export function sumarDias(k, n) {
  const { a, m, d } = partes(k);
  return clave(new Date(a, m - 1, d + n));
}

export function diasDelMes(a, m) {
  return new Date(a, m, 0).getDate();
}

export function fechaCorta(k) {
  const { m, d } = partes(k);
  return `${d} ${MESES_CORTOS[m - 1]}`;
}

export function esc(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function uid() {
  if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID().slice(0, 8);
  return Math.random().toString(36).slice(2, 10);
}

export const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

/** Fecha y hora local como "AAAA-MM-DDTHH:MM". */
export function ahoraClave(fecha = new Date()) {
  return `${clave(fecha)}T${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`;
}

/** Resta minutos a una fecha-hora local "AAAA-MM-DDTHH:MM". */
export function restarMinutos(iso, minutos) {
  const [f, h] = iso.split('T');
  const { a, m, d } = partes(f);
  const [hh, mm] = h.split(':').map(Number);
  return ahoraClave(new Date(a, m - 1, d, hh, mm - minutos));
}

/** Minutos entre dos fecha-hora locales (b - a). */
export function minutosEntre(a, b) {
  const t = (iso) => { const [f, h] = iso.split('T'); const p = partes(f); const [hh, mm] = h.split(':').map(Number); return Date.UTC(p.a, p.m - 1, p.d, hh, mm); };
  return Math.round((t(b) - t(a)) / 60000);
}
