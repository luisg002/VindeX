// Pruebas de las reglas de negocio. Se ejecutan con: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { estadoTarea, agruparTareas, resumenTareas, textoLimite, validarTarea, marcasMes, semanasDelMes, cumpleHoy, cumpleValido } from '../js/models.js';
import { diasEntre, sumarDias, esc, clave } from '../js/util.js';

const HOY = '2026-12-08';
const t = (o) => ({ id: 'x', titulo: 'a', inicio: '', limite: '', prioridad: 'media', notas: '', hecha: false, ...o });

test('RN-01: una tarea está vencida si su límite es anterior a hoy y no está hecha', () => {
  assert.equal(estadoTarea(t({ limite: '2026-12-07' }), HOY), 'vencida');
  assert.equal(estadoTarea(t({ limite: '2026-12-07', hecha: true }), HOY), 'hecha');
  assert.equal(estadoTarea(t({ limite: HOY }), HOY), 'porVencer');
});

test('RN-14: por vencer son los próximos 2 días; después, pendiente', () => {
  assert.equal(estadoTarea(t({ limite: '2026-12-10' }), HOY), 'porVencer');
  assert.equal(estadoTarea(t({ limite: '2026-12-11' }), HOY), 'pendiente');
  assert.equal(estadoTarea(t({}), HOY), 'pendiente');
});

test('agrupar y resumir tareas', () => {
  const lista = [t({ id: '1', limite: '2026-12-01' }), t({ id: '2', limite: '2026-12-09' }), t({ id: '3', limite: '2026-12-30' }), t({ id: '4', hecha: true })];
  const g = agruparTareas(lista, HOY);
  assert.deepEqual([g.vencidas.length, g.porVencer.length, g.pendientes.length, g.hechas.length], [1, 1, 1, 1]);
  assert.deepEqual(resumenTareas(lista, HOY), { hechas: 1, vencidas: 1, proximas: 2, total: 4 });
});

test('orden: por fecha, sin fecha al final, y por prioridad si empatan', () => {
  const g = agruparTareas([t({ id: 'a', limite: '2026-12-30' }), t({ id: 'b', limite: '2026-12-29', prioridad: 'baja' }), t({ id: 'c', limite: '2026-12-29', prioridad: 'alta' }), t({ id: 'd' })], HOY);
  assert.deepEqual(g.pendientes.map((x) => x.id), ['c', 'b', 'a', 'd']);
});

test('textos de fecha límite', () => {
  assert.equal(textoLimite(t({ limite: '2026-12-07' }), HOY), 'Venció ayer');
  assert.equal(textoLimite(t({ limite: '2026-12-05' }), HOY), 'Venció hace 3 días');
  assert.equal(textoLimite(t({ limite: HOY }), HOY), 'Vence hoy');
  assert.equal(textoLimite(t({ limite: '2026-12-09' }), HOY), 'Vence mañana');
  assert.equal(textoLimite(t({ limite: '2026-12-12' }), HOY), 'Vence en 4 días');
  assert.equal(textoLimite(t({ limite: '2026-12-26' }), HOY), 'Vence el 26 dic');
  assert.equal(textoLimite(t({}), HOY), 'Sin fecha límite');
});

test('RF-01, RN-04 y RN-13: validación de tareas', () => {
  assert.ok(validarTarea({ titulo: '   ', prioridad: 'media' }).titulo);
  assert.ok(validarTarea({ titulo: 'x'.repeat(101), prioridad: 'media' }).titulo);
  assert.ok(validarTarea({ titulo: 'ok', inicio: '2026-12-10', limite: '2026-12-09', prioridad: 'media' }).limite);
  assert.deepEqual(validarTarea({ titulo: 'ok', inicio: '2026-12-08', limite: '2026-12-09', prioridad: 'alta' }), {});
  assert.deepEqual(validarTarea({ titulo: 'ok', prioridad: 'media' }), {});
});

test('calendario: semanas completas y marcas', () => {
  const c = semanasDelMes(2026, 12);
  assert.equal(c.length % 7, 0);
  assert.equal(c.find((x) => !x.fuera && x.d === 1).k, '2026-12-01');
  assert.equal(c[2].k, '2026-12-01'); // diciembre de 2026 empieza en martes (domingo primero)
  assert.equal(c.filter((x) => !x.fuera).length, 31);
  const m = marcasMes([t({ limite: '2026-12-05' }), t({ limite: '2026-12-20' }), t({ limite: '2026-11-30' })], 2026, 12, HOY);
  assert.deepEqual(m, { '2026-12-05': { late: true }, '2026-12-20': { late: false } });
});

test('cumpleaños', () => {
  assert.equal(cumpleHoy({ cumple: '12-08' }, HOY), true);
  assert.equal(cumpleHoy({ cumple: '' }, HOY), false);
  assert.equal(cumpleValido('31', '2'), false);
  assert.equal(cumpleValido('29', '2'), true);
  assert.equal(cumpleValido('', ''), true);
  assert.equal(cumpleValido('5', ''), false);
});

test('utilidades de fechas y texto', () => {
  assert.equal(diasEntre('2026-12-31', '2027-01-02'), 2);
  assert.equal(sumarDias('2026-12-31', 1), '2027-01-01');
  assert.equal(clave(new Date(2026, 11, 8)), '2026-12-08');
  assert.equal(esc('<b>"hola" & \'x\'</b>'), '&lt;b&gt;&quot;hola&quot; &amp; &#39;x&#39;&lt;/b&gt;');
});

// ------------------------------------------------------------ Hábitos
import { tocaEn, racha, rachaEnPeligro, avanceHoy, textoRacha, textoDias, validarHabito, PLANTILLAS } from '../js/models.js';
const h = (o) => ({ id: 'h', nombre: 'x', dias: [0, 1, 2, 3, 4, 5, 6], hora: '20:00', minutos: 20, inicio: '2026-11-01', fin: '', aviso: true, notas: '', cumplidos: [], ...o });
// 8 dic 2026 es martes. 7 = lunes, 6 = domingo, 5 = sábado, 4 = viernes, 3 = jueves.

test('RN-03: la racha cuenta días programados consecutivos cumplidos', () => {
  assert.equal(racha(h({ cumplidos: ['2026-12-07', '2026-12-06', '2026-12-05'] }), HOY), 3);
  assert.equal(racha(h({ cumplidos: ['2026-12-08', '2026-12-07', '2026-12-06'] }), HOY), 3);
  assert.equal(racha(h({ cumplidos: ['2026-12-07', '2026-12-05'] }), HOY), 1, 'un día programado sin cumplir la corta');
  assert.equal(racha(h({}), HOY), 0);
});

test('hoy sin cumplir todavía no rompe la racha, pero un día pasado sí', () => {
  assert.equal(racha(h({ cumplidos: ['2026-12-07'] }), HOY), 1);
  assert.equal(racha(h({ cumplidos: ['2026-12-06'] }), HOY), 0);
});

test('los días en que no toca no rompen la racha (lunes, miércoles y viernes)', () => {
  const ejercicio = h({ dias: [1, 3, 5], cumplidos: ['2026-12-07', '2026-12-04', '2026-12-02'] });
  assert.equal(racha(ejercicio, HOY), 3); // lun 7, vie 4, mié 2
  assert.equal(racha(h({ dias: [1, 3, 5], cumplidos: ['2026-12-07', '2026-12-02'] }), HOY), 1); // falta el viernes 4
});

test('la racha no cuenta antes del inicio y respeta el fin', () => {
  assert.equal(racha(h({ inicio: '2026-12-06', cumplidos: ['2026-12-07', '2026-12-06', '2026-12-05'] }), HOY), 2);
  assert.equal(tocaEn(h({ fin: '2026-12-07' }), HOY), false);
  assert.equal(tocaEn(h({ inicio: '2026-12-09' }), HOY), false);
  assert.equal(tocaEn(h({ dias: [1] }), HOY), false); // hoy es martes
  assert.equal(tocaEn(h({ dias: [2] }), HOY), true);
});

test('RN-12: racha en peligro', () => {
  assert.equal(rachaEnPeligro(h({ cumplidos: ['2026-12-07'] }), HOY), true);
  assert.equal(rachaEnPeligro(h({ cumplidos: ['2026-12-07', '2026-12-08'] }), HOY), false);
  assert.equal(rachaEnPeligro(h({}), HOY), false);
  assert.equal(rachaEnPeligro(h({ dias: [1], cumplidos: ['2026-12-07'] }), HOY), false, 'hoy no toca');
});

test('avance del día y textos', () => {
  const lista = [h({ id: '1', cumplidos: ['2026-12-08'] }), h({ id: '2' }), h({ id: '3', dias: [1] })];
  assert.deepEqual(avanceHoy(lista, HOY), { hechos: 1, total: 2 });
  assert.equal(textoRacha(h({ cumplidos: ['2026-12-07', '2026-12-06'] }), HOY), 'Racha de 2 días');
  assert.equal(textoRacha(h({ cumplidos: ['2026-12-07'] }), HOY), 'Racha de 1 día');
  assert.equal(textoRacha(h({}), HOY), 'Sin racha. ¡Empieza hoy!');
  assert.equal(textoDias([0, 1, 2, 3, 4, 5, 6]), 'Todos los días');
  assert.equal(textoDias([1, 2, 3, 4, 5]), 'De lunes a viernes');
  assert.equal(textoDias([1, 3, 5]), 'lunes, miércoles y viernes');
  assert.equal(textoDias([2]), 'Los martes');
});

test('validación de hábitos y plantillas', () => {
  assert.ok(validarHabito(h({ nombre: ' ' })).nombre);
  assert.ok(validarHabito(h({ dias: [] })).dias);
  assert.ok(validarHabito(h({ minutos: '0' })).minutos);
  assert.ok(validarHabito(h({ fin: '2026-10-01' })).fin);
  assert.deepEqual(validarHabito(h({ minutos: '20' })), {});
  assert.equal(PLANTILLAS.length, 4);
  assert.deepEqual(PLANTILLAS.find((p) => p.id === 'ejercicio').dias, [1, 3, 5]);
  assert.deepEqual(PLANTILLAS.find((p) => p.id === 'estudiar').dias, [1, 2, 3, 4, 5]);
});

// ------------------------------------------------------------ Eventos y avisos
import { avisosPorDefecto, validarEvento, estadoEvento, ordenarEventos, avisosPendientes, textoFecha, marcasEventos } from '../js/models.js';
import { restarMinutos, minutosEntre, ahoraClave } from '../js/util.js';
const ev = (o) => ({ id: 'e1', titulo: 'Presentación', inicio: '2026-12-26T10:00', fin: '', lugar: '', notas: '', importante: false, avisos: ['1d', '1h'], ...o });
const est = (o) => ({ perfil: { ajustes: { avisos: true } }, eventos: [], habitos: [], ...o });

test('RN-08: avisos predeterminados', () => {
  assert.deepEqual(avisosPorDefecto(false), ['1d', '1h']);
  assert.deepEqual(avisosPorDefecto(true), ['3d', '1d', '1h']);
});

test('RN-05 y RN-13: validación de eventos', () => {
  const ok = { titulo: 'x', fechaInicio: '2026-12-26', horaInicio: '10:00', fechaFin: '', horaFin: '' };
  assert.deepEqual(validarEvento(ok), {});
  assert.ok(validarEvento({ ...ok, titulo: '' }).titulo);
  assert.ok(validarEvento({ ...ok, horaInicio: '' }).inicio);
  assert.ok(validarEvento({ ...ok, fechaFin: '2026-12-26' }).fin, 'fin incompleto');
  assert.ok(validarEvento({ ...ok, fechaFin: '2026-12-26', horaFin: '09:00' }).fin, 'fin antes del inicio');
  assert.deepEqual(validarEvento({ ...ok, fechaFin: '2026-12-26', horaFin: '11:30' }), {});
});

test('estado del evento: pasado, pronto y próximo', () => {
  const ahora = '2026-12-08T09:00';
  assert.equal(estadoEvento(ev({ inicio: '2026-12-07T17:00' }), ahora), 'pasado');
  assert.equal(estadoEvento(ev({ inicio: '2026-12-08T08:00', fin: '2026-12-08T10:00' }), ahora), 'pronto', 'en curso');
  assert.equal(estadoEvento(ev({ inicio: '2026-12-10T12:00' }), ahora), 'pronto');
  assert.equal(estadoEvento(ev({ inicio: '2026-12-26T10:00' }), ahora), 'proximo');
  assert.deepEqual(ordenarEventos([ev({ id: 'b', inicio: '2026-12-27T10:00' }), ev({ id: 'a', inicio: '2026-12-26T10:00' })]).map((x) => x.id), ['a', 'b']);
});

test('RF-03: avisos pendientes de eventos', () => {
  const e = est({ eventos: [ev({})] });
  assert.equal(avisosPendientes(e, '2026-12-24T09:59').length, 0);
  assert.deepEqual(avisosPendientes(e, '2026-12-25T10:00').map((a) => a.clave), ['e|e1|1d']);
  const dos = avisosPendientes(e, '2026-12-26T09:30').map((a) => a.clave);
  assert.deepEqual(dos, ['e|e1|1d', 'e|e1|1h']);
  assert.equal(avisosPendientes(e, '2026-12-25T10:00', ['e|e1|1d']).length, 0, 'no repite avisos ya dados');
  assert.equal(avisosPendientes(e, '2026-12-26T10:01').length, 0, 'un evento ya empezado no avisa');
  assert.match(avisosPendientes(e, '2026-12-26T09:30')[1].texto, /en 30 minutos/);
});

test('RF-03: evento importante avisa 3 días antes; cambiar avisos solo usa los elegidos', () => {
  const imp = est({ eventos: [ev({ importante: true, avisos: ['3d', '1d', '1h'] })] });
  assert.deepEqual(avisosPendientes(imp, '2026-12-23T10:00').map((a) => a.clave), ['e|e1|3d']);
  const solo = est({ eventos: [ev({ avisos: ['1w'] })] });
  assert.deepEqual(avisosPendientes(solo, '2026-12-25T10:00').map((a) => a.clave), ['e|e1|1w']);
});

test('RF-03: avisos de hábitos y ajuste de avisos apagado', () => {
  const hab = h({ id: 'h1', nombre: 'Leer', hora: '20:00', aviso: true });
  assert.deepEqual(avisosPendientes(est({ habitos: [hab] }), '2026-12-08T20:05').map((a) => a.clave), ['h|h1|2026-12-08']);
  assert.equal(avisosPendientes(est({ habitos: [hab] }), '2026-12-08T19:59').length, 0);
  assert.equal(avisosPendientes(est({ habitos: [{ ...hab, cumplidos: ['2026-12-08'] }] }), '2026-12-08T20:05').length, 0);
  assert.equal(avisosPendientes(est({ habitos: [{ ...hab, aviso: false }] }), '2026-12-08T20:05').length, 0);
  assert.equal(avisosPendientes({ ...est({ habitos: [hab] }), perfil: { ajustes: { avisos: false } } }, '2026-12-08T20:05').length, 0);
});

test('fechas y marcas de eventos', () => {
  assert.equal(textoFecha('2026-12-08', HOY), 'Hoy');
  assert.equal(textoFecha('2026-12-09', HOY), 'Mañana');
  assert.equal(textoFecha('2026-12-07', HOY), 'Ayer');
  assert.equal(textoFecha('2026-12-26', HOY), 'sáb 26 dic');
  assert.deepEqual(marcasEventos([ev({})], 2026, 12), { '2026-12-26': { late: false } });
  assert.equal(restarMinutos('2026-12-26T00:30', 60), '2026-12-25T23:30');
  assert.equal(minutosEntre('2026-12-25T23:30', '2026-12-26T00:30'), 60);
  assert.equal(ahoraClave(new Date(2026, 11, 8, 6, 5)), '2026-12-08T06:05');
});
