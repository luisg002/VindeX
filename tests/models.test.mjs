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
