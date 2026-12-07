# Análisis de requerimientos - VindeX

Versión 0.1 (borrador) · 6 de diciembre de 2026

Este documento desarrolla los requerimientos resumidos en el [Project Charter](Project-Charter.md). Los identificadores RF y RNF son los mismos del charter. Los valores marcados como **propuesta** son decisiones iniciales que se pueden cambiar.

## 1. Propósito y alcance

VindeX es una aplicación personal e instalable (PWA) para gestionar tareas, eventos con recordatorio y hábitos con rachas. Funciona en celular y computadora, sin cuentas de usuario ni servidor: los datos se guardan en el propio dispositivo.

Este análisis describe qué debe hacer la aplicación y bajo qué condiciones. El cómo (pantallas, estructura de código) se resuelve en la fase de diseño.

## 2. Usuarios y contexto de uso

| Actor | Descripción |
| --- | --- |
| Usuario | Persona que organiza su día desde el celular o la computadora. No necesita registrarse. Hay un solo usuario por dispositivo. |
| Navegador del dispositivo | Almacena los datos locales y muestra las notificaciones y avisos de la app. |

## 3. Historias de usuario

| ID | Historia | Requerimiento |
| --- | --- | --- |
| HU-01 | Como usuario, quiero crear una tarea con título, fecha límite y prioridad para no olvidar lo que tengo pendiente. | RF-01 |
| HU-02 | Como usuario, quiero editar una tarea para corregir sus datos. | RF-01 |
| HU-03 | Como usuario, quiero marcar una tarea como completada para llevar el avance. | RF-01 |
| HU-04 | Como usuario, quiero eliminar una tarea que ya no necesito. | RF-01 |
| HU-05 | Como usuario, quiero ver mis tareas separadas en Hoy, Próximas y Completadas para enfocarme en lo urgente. | RF-01 |
| HU-06 | Como usuario, quiero crear un evento con título, fecha, hora y notas para programar mis compromisos. | RF-02 |
| HU-07 | Como usuario, quiero editar o eliminar un evento cuando cambien mis planes. | RF-02 |
| HU-08 | Como usuario, quiero ver mis eventos ordenados por fecha para saber qué sigue. | RF-02 |
| HU-09 | Como usuario, quiero recibir un recordatorio antes de un evento o de la fecha límite de una tarea para no olvidarlos. | RF-03 |
| HU-10 | Como usuario, quiero crear un hábito con nombre para darle seguimiento diario. | RF-04 |
| HU-11 | Como usuario, quiero marcar un hábito como cumplido hoy para registrar mi avance. | RF-04 |
| HU-12 | Como usuario, quiero ver la racha de cada hábito para mantener la constancia. | RF-04 |
| HU-13 | Como usuario, quiero editar o eliminar un hábito. | RF-04 |
| HU-14 | Como usuario, quiero una pantalla de inicio con el resumen de mi día para saber qué hacer al abrir la app. | RF-05 |
| HU-15 | Como usuario, quiero instalar la app en mi dispositivo para abrirla como cualquier otra. | RNF-01, RNF-02 |
| HU-16 | Como usuario, quiero usar la app sin internet para consultarla en cualquier lugar. | RNF-02 |

## 4. Requerimientos funcionales

### RF-01: Gestión de tareas

El usuario crea, edita, completa y elimina tareas.

- Campos: título (obligatorio), descripción (opcional), fecha límite (opcional) y prioridad (alta, media o baja).
- La lista se divide en Hoy, Próximas y Completadas.

Criterios de aceptación:

- Dado que el usuario escribe un título, cuando guarda la tarea, entonces aparece en la lista correspondiente.
- Dado que intenta guardar una tarea sin título, entonces la app lo impide y muestra un mensaje.
- Dado que marca una tarea como completada, entonces pasa a Completadas y puede volver a marcarse como pendiente.
- Dado que elimina una tarea, entonces desaparece de la lista y no reaparece al reabrir la app.

### RF-02: Gestión de eventos

El usuario programa, edita y elimina eventos.

- Campos: título (obligatorio), fecha (obligatoria), hora (obligatoria) y notas (opcional).
- Los eventos se muestran ordenados por fecha y hora, y los pasados se distinguen de los próximos.

Criterios de aceptación:

- Dado que el usuario completa título, fecha y hora, cuando guarda, entonces el evento aparece en su lugar según la fecha.
- Dado que falta la fecha o la hora, entonces la app no guarda el evento y lo indica.

### RF-03: Recordatorios

La app avisa de tareas con fecha límite y de eventos próximos.

- Al abrir la app, se muestran los pendientes que vencen hoy y los eventos del día.
- Si el usuario concede permiso, se usan notificaciones del navegador.
- Antelación predeterminada del aviso de un evento: 15 minutos antes (**propuesta**, configurable por evento).

Criterios de aceptación:

- Dado que hay tareas que vencen hoy, cuando el usuario abre la app, entonces las ve destacadas.
- Dado que el usuario concedió permiso de notificaciones y la app está abierta o instalada, cuando llega la hora del aviso, entonces aparece la notificación.
- Dado que el navegador no permite notificaciones, entonces el resumen al abrir la app sigue funcionando.

### RF-04: Hábitos y rachas

El usuario registra hábitos y marca su cumplimiento diario.

- Campos: nombre (obligatorio). En esta versión los hábitos son diarios (**propuesta**).
- Cada hábito muestra su racha actual: días consecutivos cumplidos.

Criterios de aceptación:

- Dado que el usuario marca un hábito hoy, entonces queda registrado como cumplido ese día y puede desmarcarse.
- Dado que cumplió un hábito 3 días seguidos, entonces su racha es 3.
- Dado que pasó un día completo sin marcarlo, entonces la racha vuelve a 0.

### RF-05: Pantalla de inicio

Resume el día en una sola pantalla.

- Tareas que vencen hoy o están vencidas.
- Eventos de hoy y próximos.
- Hábitos pendientes de marcar hoy.

Criterios de aceptación:

- Dado que existen datos de los tres módulos, cuando el usuario abre la app, entonces ve los tres resúmenes sin cambiar de pantalla.
- Dado que no hay datos, entonces ve un mensaje que lo invita a crear su primera tarea, evento o hábito.

## 5. Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Una tarea está vencida si su fecha límite es anterior a hoy y no está completada. |
| RN-02 | La prioridad de una tarea es alta, media o baja; por defecto es media (**propuesta**). |
| RN-03 | La racha de un hábito es el número de días consecutivos cumplidos que terminan hoy o ayer. Si el último día cumplido es anterior a ayer, la racha es 0. |
| RN-04 | El título o nombre de tareas, eventos y hábitos es obligatorio y tiene un máximo de 100 caracteres (**propuesta**). |
| RN-05 | Un evento requiere fecha y hora para guardarse. |

## 6. Requerimientos no funcionales

| ID | Requerimiento | Cómo se verifica |
| --- | --- | --- |
| RNF-01 | La app funciona en Android, iOS y navegadores de escritorio. | Pruebas en al menos un celular y una computadora. |
| RNF-02 | La app se puede instalar y usar sin conexión. | Instalarla y abrirla con el internet apagado. |
| RNF-03 | La interfaz es sencilla y se adapta a pantallas de celular y de computadora. | Revisión en pantalla pequeña y grande. |
| RNF-04 | Los datos se conservan en el dispositivo al cerrar la app. | Crear datos, cerrar la app y volver a abrirla. |

## 7. Datos que maneja la aplicación

Modelo preliminar, guardado en el navegador (`localStorage`). El diseño detallado se define en la fase de diseño.

| Entidad | Atributos |
| --- | --- |
| Tarea | id, título, descripción, fecha límite, prioridad, completada |
| Evento | id, título, fecha, hora, notas, minutos de aviso |
| Hábito | id, nombre, fechas en que se cumplió |

## 8. Restricciones y supuestos

Se mantienen las del charter: 3 semanas, una sola persona, sin servidor y sin presupuesto. Fuera del alcance: cuentas de usuario, sincronización entre dispositivos y publicación en tiendas de aplicaciones.

## 9. Trazabilidad con los objetivos del charter

| Objetivo específico del charter | Requerimientos relacionados |
| --- | --- |
| 3. Implementar tareas, hábitos y eventos | RF-01, RF-02, RF-04, RF-05 |
| 4. Instalar la app y usarla sin conexión | RNF-01, RNF-02 |
| 5. Probar cada módulo | Criterios de aceptación de RF-01 a RF-05 |

## 10. Preguntas abiertas

- ¿El profesor pide un formato específico para este documento (por ejemplo IEEE 830 o una plantilla propia)?
- ¿Los hábitos serán solo diarios, o también por días de la semana?
- ¿El aviso predeterminado de 15 minutos antes de un evento es adecuado?
