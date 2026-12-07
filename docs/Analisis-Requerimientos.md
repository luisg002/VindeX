# Análisis de requerimientos - VindeX

Versión 0.3 (borrador) · 7 de diciembre de 2026

Este documento desarrolla los requerimientos resumidos en el [Project Charter](Project-Charter.md). Los identificadores RF y RNF son los mismos del charter. Los valores marcados como **propuesta** son decisiones iniciales que se pueden cambiar.

## 1. Propósito y alcance

VindeX es una aplicación personal e instalable (PWA) para gestionar tareas, eventos con avisos y hábitos con rachas y reporte mensual. Funciona en celular y computadora, sin cuentas de usuario ni servidor: los datos se guardan en el propio dispositivo.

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
| HU-09 | Como usuario, quiero recibir varios avisos antes de un evento, y no uno solo, para que no se me pase aunque ya me hayan avisado una vez. | RF-03 |
| HU-10 | Como usuario, quiero crear un hábito con nombre para darle seguimiento diario. | RF-04 |
| HU-11 | Como usuario, quiero marcar un hábito como cumplido hoy para registrar mi avance. | RF-04 |
| HU-12 | Como usuario, quiero ver la racha de cada hábito para mantener la constancia. | RF-04 |
| HU-13 | Como usuario, quiero editar o eliminar un hábito. | RF-04 |
| HU-14 | Como usuario, quiero una pantalla de inicio con el resumen de mi día para saber qué hacer al abrir la app. | RF-05 |
| HU-15 | Como usuario, quiero instalar la app en mi dispositivo para abrirla como cualquier otra. | RNF-01, RNF-02 |
| HU-16 | Como usuario, quiero usar la app sin internet para consultarla en cualquier lugar. | RNF-02 |
| HU-17 | Como usuario, quiero marcar un evento como importante para recibir más avisos y con más anticipación. | RF-02, RF-03 |
| HU-18 | Como usuario, quiero ver un reporte mensual de mis hábitos para saber cómo voy. | RF-06 |
| HU-19 | Como usuario, quiero recibir un mensaje según mi rendimiento del mes para motivarme o reorientarme. | RF-06 |
| HU-20 | Como usuario, quiero ver destacadas las tareas que vencen hoy al abrir la app para atenderlas primero. | RF-03 |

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

- Campos: título (obligatorio), fecha (obligatoria), hora (obligatoria), notas (opcional), importante (sí o no; por defecto no) y avisos (opcional; si no se eligen, se usan los predeterminados de RF-03).
- Los eventos se muestran ordenados por fecha y hora, y los pasados se distinguen de los próximos.
- Los eventos importantes se distinguen visualmente de los demás.

Criterios de aceptación:

- Dado que el usuario completa título, fecha y hora, cuando guarda, entonces el evento aparece en su lugar según la fecha.
- Dado que falta la fecha o la hora, entonces la app no guarda el evento y lo indica.
- Dado que marca un evento como importante, entonces se muestra con un distintivo en la lista.

### RF-03: Recordatorios y avisos

La app avisa varias veces antes de cada evento y recuerda las tareas que vencen.

- **Avisos de eventos:** cada evento puede tener varios avisos. Predeterminados (**propuesta**): 1 día antes y 1 hora antes. Para un evento importante (**propuesta**): 3 días antes, 1 día antes y 1 hora antes.
- El usuario puede cambiar los avisos de cada evento eligiendo entre tiempos de anticipación predefinidos, por ejemplo 1 hora, 1 día, 3 días y 1 semana (**propuesta**).
- **Tareas con fecha límite:** al abrir la app se destacan las que vencen hoy o ya están vencidas.
- Si el usuario concede permiso, se usan notificaciones del navegador. Si no, los avisos se ven dentro de la app, en la pantalla de inicio (RF-05).

Criterios de aceptación:

- Dado un evento con los avisos predeterminados, cuando falta 1 día para el evento y la app puede notificar, entonces aparece un aviso, y aparece otro cuando falta 1 hora.
- Dado un evento importante, cuando faltan 3 días, entonces aparece también el aviso de 3 días antes.
- Dado que el usuario cambia los avisos de un evento, entonces solo se usan los que eligió.
- Dado que el navegador no permite notificaciones, entonces el evento sigue apareciendo en la sección de próximos eventos de la pantalla de inicio.
- Dado que hay tareas que vencen hoy, cuando el usuario abre la app, entonces las ve destacadas.

### RF-04: Hábitos y rachas

El usuario registra hábitos y marca su cumplimiento diario.

- Campos: nombre (obligatorio). Los hábitos son diarios en esta versión.
- Cada hábito muestra su racha actual: días consecutivos cumplidos.

Criterios de aceptación:

- Dado que el usuario marca un hábito hoy, entonces queda registrado como cumplido ese día y puede desmarcarse.
- Dado que cumplió un hábito 3 días seguidos, entonces su racha es 3.
- Dado que pasó un día completo sin marcarlo, entonces la racha vuelve a 0.

### RF-05: Pantalla de inicio

Resume el día en una sola pantalla.

- Tareas que vencen hoy o están vencidas.
- Eventos de hoy y de los próximos 2 días, destacando los importantes.
- Hábitos pendientes de marcar hoy.

Criterios de aceptación:

- Dado que existen datos de los tres módulos, cuando el usuario abre la app, entonces ve los tres resúmenes sin cambiar de pantalla.
- Dado que hay un evento importante en los próximos 2 días, entonces aparece destacado.
- Dado que no hay datos, entonces ve un mensaje que lo invita a crear su primera tarea, evento o hábito.

### RF-06: Reporte mensual de hábitos

El usuario consulta cómo le fue con sus hábitos durante un mes. Es el requerimiento de **menor prioridad**: si falta tiempo, es el primero que se recorta.

- Se puede consultar el mes actual y los meses anteriores que tengan registros.
- El reporte muestra: el porcentaje de cumplimiento general del mes, la mejor racha del mes, el hábito más constante, el hábito que menos se cumplió y un mensaje según el rendimiento.
- Se calcula con los registros diarios existentes, se muestra en pantalla y no se exporta.

Criterios de aceptación:

- Dado que hay registros de hábitos en el mes, cuando el usuario abre el reporte, entonces ve el porcentaje, la mejor racha, el hábito más constante, el menos cumplido y un mensaje.
- Dado que el cumplimiento es de 80% o más, entonces el mensaje felicita al usuario por su constancia.
- Dado que el cumplimiento está entre 50% y 79%, entonces el mensaje lo anima a mejorar.
- Dado que el cumplimiento es menor de 50%, entonces el mensaje lo apoya para retomar el ritmo.
- Dado que no hay registros en el mes, entonces se indica que no hay datos y se invita a marcar hábitos.

## 5. Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Una tarea está vencida si su fecha límite es anterior a hoy y no está completada. |
| RN-02 | La prioridad de una tarea es alta, media o baja; por defecto es media (**propuesta**). |
| RN-03 | La racha de un hábito es el número de días consecutivos cumplidos que terminan hoy o ayer. Si el último día cumplido es anterior a ayer, la racha es 0. |
| RN-04 | El título o nombre de tareas, eventos y hábitos es obligatorio y tiene un máximo de 100 caracteres (**propuesta**). |
| RN-05 | Un evento requiere fecha y hora para guardarse. |
| RN-06 | El cumplimiento mensual es el total de días cumplidos de todos los hábitos entre el total de días posibles. Los días posibles de cada hábito se cuentan desde su fecha de creación y, en el mes actual, hasta hoy. |
| RN-07 | El mensaje del reporte depende del cumplimiento mensual: 80% o más, felicitación; de 50% a 79%, ánimo; menos de 50%, apoyo (**propuesta**). |
| RN-08 | Avisos predeterminados de un evento: 1 día y 1 hora antes. Evento importante: 3 días, 1 día y 1 hora antes (**propuesta**). |
| RN-09 | La app solo guarda los datos del perfil (nombre, cumpleaños opcional y nombre de la mascota) y los que el usuario crea. No pide correo, contraseña, teléfono, ubicación ni datos de pago, y no envía datos fuera del dispositivo. |
| RN-10 | Los datos se conservan hasta que el usuario los elimine. Debe existir una opción para borrar todos los datos. |
| RN-11 | El usuario debe aceptar los [términos de uso y el aviso de privacidad](Terminos-y-Privacidad.md) antes de comenzar a usar la app. |

## 6. Requerimientos no funcionales

| ID | Requerimiento | Cómo se verifica |
| --- | --- | --- |
| RNF-01 | La app funciona en Android, iOS y navegadores de escritorio. | Pruebas en al menos un celular y una computadora. |
| RNF-02 | La app se puede instalar y usar sin conexión. | Instalarla y abrirla con el internet apagado. |
| RNF-03 | La interfaz es sencilla y se adapta a pantallas de celular y de computadora. | Revisión en pantalla pequeña y grande. |
| RNF-04 | Los datos se conservan en el dispositivo al cerrar la app. | Crear datos, cerrar la app y volver a abrirla. |

## 7. Datos que maneja la aplicación

Modelo preliminar, guardado en el navegador (`localStorage`). El diseño detallado se define en la fase de diseño. El reporte mensual se calcula con estos datos y no se guarda.

| Entidad | Atributos |
| --- | --- |
| Perfil | nombre, cumpleaños (día y mes; opcional), nombre de la mascota, términos aceptados (sí o no y fecha), ajustes (por ejemplo, pétalos activados) |
| Tarea | id, título, descripción, fecha límite, prioridad, completada |
| Evento | id, título, fecha, hora, notas, importante, avisos (lista de anticipaciones) |
| Hábito | id, nombre, fecha de creación, fechas en que se cumplió |

## 8. Restricciones y supuestos

Se mantienen las del charter: 3 semanas, una sola persona, sin servidor y sin presupuesto. Fuera del alcance: cuentas de usuario, sincronización entre dispositivos y publicación en tiendas de aplicaciones.

Una PWA no garantiza notificaciones con la app completamente cerrada en todos los dispositivos. Por eso los eventos próximos también se muestran dentro de la app (RF-05).

## 9. Trazabilidad con los objetivos del charter

| Objetivo específico del charter | Requerimientos relacionados |
| --- | --- |
| 3. Implementar tareas, hábitos y eventos | RF-01, RF-02, RF-03, RF-04, RF-05, RF-06 |
| 4. Instalar la app y usarla sin conexión | RNF-01, RNF-02 |
| 5. Probar cada módulo | Criterios de aceptación de RF-01 a RF-06 |

## 10. Decisiones tomadas

| Fecha | Tema | Decisión |
| --- | --- | --- |
| 6 de diciembre de 2026 | Formato del documento | El profesor no pidió una plantilla específica; se usa este formato. |
| 6 de diciembre de 2026 | Hábitos | Solo diarios en esta versión. |
| 6 de diciembre de 2026 | Avisos de eventos | Varios avisos por evento, con opción de marcarlos como importantes. |
| 6 de diciembre de 2026 | Reporte mensual | Se incluye como RF-06, con la prioridad más baja. |
| 7 de diciembre de 2026 | Pantalla inicial | No hay inicio de sesión (fuera del alcance del charter). Se usa una pantalla de Bienvenida con nombre, cumpleaños opcional, nombre de la mascota y aceptación de términos. |
| 7 de diciembre de 2026 | Privacidad | Se redacta [Terminos-y-Privacidad.md](Terminos-y-Privacidad.md) y se agregan RN-09 a RN-11 y la entidad Perfil. La pantalla de Bienvenida y la mascota se formalizarán como requerimientos (RF-07 y siguientes) cuando se apruebe el diseño. |

No hay preguntas abiertas por ahora.
