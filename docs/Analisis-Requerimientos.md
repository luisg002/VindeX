# Análisis de requerimientos - VindeX

Versión 1.2 · 12 de diciembre de 2026

Este documento desarrolla los requerimientos resumidos en el [Project Charter](Project-Charter.md). Los identificadores RF y RNF son los mismos del charter. Los valores marcados como **propuesta** son decisiones iniciales que se pueden cambiar.

## 1. Objetivo y alcance de VindeX

VindeX es una aplicación personal e instalable (PWA) para gestionar tareas, eventos con avisos y hábitos con rachas, con reportes mensuales. Funciona en celular y computadora, sin cuentas de usuario ni servidor: los datos se guardan en el propio dispositivo. La necesidad que atiende y las razones del proyecto están en la [justificación del charter](Project-Charter.md#2-justificación).

### 1.1 Objetivo de la aplicación

**Objetivo general:** que una persona organice su día y mantenga su constancia desde un solo lugar, viendo lo que tiene pendiente, recibiendo avisos a tiempo y consultando su avance, sin crear cuentas ni depender de internet.

**Objetivos específicos:**

1. Registrar y consultar tareas con fecha límite y prioridad, separadas en vencidas, por vencer y completadas, y verlas en un calendario mensual (RF-01).
2. Programar eventos y avisar varias veces antes de que ocurran, con más anticipación si son importantes (RF-02 y RF-03).
3. Dar seguimiento a hábitos en los días elegidos, con rachas y aviso cuando una racha está en peligro (RF-04).
4. Mostrar al abrir la app un resumen del día y, al cerrar el mes, reportes de cumplimiento (RF-05 y RF-06).
5. Funcionar en Android, iOS y escritorio, instalarse como app y usarse sin conexión (RNF-01 y RNF-02).
6. Conservar los datos solo en el dispositivo y permitir borrarlos por completo (RF-08 y RNF-04).

### 1.2 Alcance de la aplicación

**Incluye:**

| Área | Qué permite hacer | Requerimiento |
| --- | --- | --- |
| Tareas | Crear, editar, completar y eliminar, con fecha de inicio y límite, prioridad y notas; calendario mensual y notas rápidas | RF-01 |
| Eventos | Crear, editar y eliminar eventos con inicio, fin, lugar y notas; marcarlos como importantes | RF-02 |
| Avisos | Varios avisos antes de cada evento, aviso de racha en peligro y notificaciones del navegador si el usuario las permite | RF-03 |
| Hábitos | Plantillas, días de la semana, hora, registro diario, rachas y aviso opcional | RF-04 |
| Inicio | Resumen del día: tareas, eventos próximos, hábitos pendientes y cumpleaños | RF-05 |
| Reportes | Mensuales: general, de tareas, de eventos y de hábitos, con un mensaje según el cumplimiento | RF-06 |
| Perfil | Bienvenida con nombre, cumpleaños opcional y aceptación de términos; Ajustes; información y privacidad; borrado de todos los datos | RF-07 a RF-09 |
| Extra de cierre | Mascota animada y pétalos de fondo, que se pueden desactivar | RF-10 |
| Plataforma | Instalación como app, uso sin conexión, interfaz adaptable a celular y computadora | RNF-01 a RNF-03 |

**Condiciones de uso:** una persona por dispositivo, interfaz en español y datos guardados en el navegador del dispositivo.

**No incluye:**

- Cuentas de usuario, inicio de sesión ni sincronización entre dispositivos.
- Servidor, base de datos externa ni copias de seguridad en la nube.
- Exportar o importar los datos.
- Compartir tareas, eventos o hábitos con otras personas.
- Publicación en tiendas de aplicaciones.
- Alarmas garantizadas con la app completamente cerrada: los avisos funcionan mientras la app está abierta o en segundo plano.

Como los datos viven en el navegador, borrar los datos del sitio o cambiar de dispositivo implica perderlos. Por eso la app avisa antes de borrar y lo explica en los [términos](Terminos-y-Privacidad.md).

Este análisis describe qué debe hacer la aplicación y bajo qué condiciones. El cómo (pantallas, estructura de código) se resuelve en la fase de diseño, documentada en [Diseno.md](Diseno.md). Esta versión incorpora lo que el diseño de pantallas agregó o precisó y refleja lo implementado.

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
| HU-05 | Como usuario, quiero ver mis tareas separadas en Vencidas, A vencer y Completadas, y en un calendario mensual, para enfocarme en lo urgente. | RF-01 |
| HU-06 | Como usuario, quiero crear un evento con título, fecha, hora y notas para programar mis compromisos. | RF-02 |
| HU-07 | Como usuario, quiero editar o eliminar un evento cuando cambien mis planes. | RF-02 |
| HU-08 | Como usuario, quiero ver mis eventos ordenados por fecha para saber qué sigue. | RF-02 |
| HU-09 | Como usuario, quiero recibir varios avisos antes de un evento, y no uno solo, para que no se me pase aunque ya me hayan avisado una vez. | RF-03 |
| HU-10 | Como usuario, quiero crear un hábito con nombre, días de la semana y hora para darle seguimiento. | RF-04 |
| HU-11 | Como usuario, quiero marcar un hábito como cumplido hoy para registrar mi avance. | RF-04 |
| HU-12 | Como usuario, quiero ver la racha de cada hábito, y que se me avise cuando está en peligro, para mantener la constancia. | RF-04, RF-05 |
| HU-13 | Como usuario, quiero editar o eliminar un hábito. | RF-04 |
| HU-14 | Como usuario, quiero una pantalla de inicio con el resumen de mi día para saber qué hacer al abrir la app. | RF-05 |
| HU-15 | Como usuario, quiero instalar la app en mi dispositivo para abrirla como cualquier otra. | RNF-01, RNF-02 |
| HU-16 | Como usuario, quiero usar la app sin internet para consultarla en cualquier lugar. | RNF-02 |
| HU-17 | Como usuario, quiero marcar un evento como importante para recibir más avisos y con más anticipación. | RF-02, RF-03 |
| HU-18 | Como usuario, quiero ver reportes mensuales de mis tareas, eventos y hábitos para saber cómo voy. | RF-06 |
| HU-19 | Como usuario, quiero recibir un mensaje según mi rendimiento del mes para motivarme o reorientarme. | RF-06 |
| HU-20 | Como usuario, quiero ver destacadas las tareas que vencen hoy al abrir la app para atenderlas primero. | RF-03 |
| HU-21 | Como usuario, quiero un calendario mensual con marcas en los días que tienen tareas o eventos para ubicarme de un vistazo. | RF-01, RF-02 |
| HU-22 | Como usuario, quiero agregar fecha de inicio, prioridad y notas a una tarea para describirla mejor. | RF-01 |
| HU-23 | Como usuario, quiero indicar inicio, fin y lugar de un evento para registrar compromisos con duración. | RF-02 |
| HU-24 | Como usuario, quiero elegir un hábito de una lista de plantillas (leer, hacer ejercicio, meditar, estudiar) o crear el mío para empezar más rápido. | RF-04 |
| HU-25 | Como usuario, quiero un reporte de tareas con una gráfica que muestre hechas, vencidas y próximas. | RF-06 |
| HU-26 | Como usuario, quiero un reporte de eventos que separe los que ya pasaron de los que vienen. | RF-06 |
| HU-27 | Como usuario, quiero un reporte general del mes con lo más importante de los tres módulos. | RF-06 |
| HU-28 | Como usuario, quiero una pantalla de bienvenida donde diga mi nombre y acepte los términos, para empezar a usar la app sin crear una cuenta. | RF-07 |
| HU-29 | Como usuario, quiero cambiar mi nombre, mi cumpleaños y mis avisos desde Ajustes. | RF-08 |
| HU-30 | Como usuario, quiero borrar todos mis datos, con una confirmación, para dejar la app como nueva. | RF-08 |
| HU-31 | Como usuario, quiero una pantalla de información con los términos, la privacidad y los créditos. | RF-09 |

## 4. Requerimientos funcionales

### RF-01: Gestión de tareas

El usuario crea, edita, completa y elimina tareas.

- Campos: título (obligatorio), fecha de inicio (opcional), fecha límite (opcional), prioridad (alta, media o baja) y notas (opcional).
- La pantalla de Tareas muestra un calendario mensual con marcas en los días que tienen tareas, las tareas vencidas, las que están por vencer y un resumen en gráfica de pastel (hechas, vencidas y próximas).
- Incluye un espacio de notas rápidas de texto libre.

Criterios de aceptación:

- Dado que el usuario escribe un título, cuando guarda la tarea, entonces aparece en la lista correspondiente.
- Dado que intenta guardar una tarea sin título, entonces la app lo impide y muestra un mensaje.
- Dado que marca una tarea como completada, entonces pasa a Completadas y puede volver a marcarse como pendiente.
- Dado que una tarea tiene fecha límite anterior a hoy y no está completada, entonces aparece en Vencidas con una insignia.
- Dado que elige un día en el calendario, entonces ve las tareas de ese día.
- Dado que elimina una tarea, entonces desaparece de la lista y no reaparece al reabrir la app.

### RF-02: Gestión de eventos

El usuario programa, edita y elimina eventos.

- Campos: título (obligatorio), inicio (fecha y hora obligatorias), fin (fecha y hora; opcional), lugar (texto opcional), notas (opcional), importante (sí o no; por defecto no) y avisos (opcional; si no se eligen, se usan los predeterminados de RF-03).
- La pantalla de Eventos muestra un calendario mensual con marcas y la lista de eventos ordenada por fecha y hora, con los pasados distinguidos de los próximos.
- Los eventos importantes se distinguen visualmente de los demás.

Criterios de aceptación:

- Dado que el usuario completa título, fecha y hora, cuando guarda, entonces el evento aparece en su lugar según la fecha.
- Dado que falta la fecha o la hora de inicio, entonces la app no guarda el evento y lo indica.
- Dado que el fin es anterior al inicio, entonces la app no guarda el evento y lo indica.
- Dado que marca un evento como importante, entonces se muestra con un distintivo en la lista.

### RF-03: Recordatorios y avisos

La app avisa varias veces antes de cada evento y recuerda las tareas que vencen.

- **Avisos de eventos:** cada evento puede tener varios avisos. Predeterminados (**propuesta**): 1 día antes y 1 hora antes. Para un evento importante (**propuesta**): 3 días antes, 1 día antes y 1 hora antes.
- El usuario puede cambiar los avisos de cada evento eligiendo entre tiempos de anticipación predefinidos, por ejemplo 1 hora, 1 día, 3 días y 1 semana (**propuesta**).
- **Hábitos con aviso:** si el hábito tiene el aviso activado, se avisa a su hora en los días elegidos.
- **Tareas con fecha límite:** al abrir la app se destacan las que vencen hoy o ya están vencidas.
- Si el usuario concede permiso, se usan notificaciones del navegador. Si no, los avisos se ven dentro de la app, en la pantalla de inicio (RF-05).

Criterios de aceptación:

- Dado un evento con los avisos predeterminados, cuando falta 1 día para el evento y la app puede notificar, entonces aparece un aviso, y aparece otro cuando falta 1 hora.
- Dado un evento importante, cuando faltan 3 días, entonces aparece también el aviso de 3 días antes.
- Dado que el usuario cambia los avisos de un evento, entonces solo se usan los que eligió.
- Dado que el navegador no permite notificaciones, entonces el evento sigue apareciendo en la sección de próximos eventos de la pantalla de inicio.
- Dado que hay tareas que vencen hoy, cuando el usuario abre la app, entonces las ve destacadas.

### RF-04: Hábitos y rachas

El usuario registra hábitos y marca su cumplimiento en los días que le toca.

- Campos: nombre (obligatorio), días de la semana (por defecto todos), hora, duración en minutos, fecha de inicio, fecha de fin (opcional), aviso (sí o no) y notas (opcional).
- Al agregar un hábito se puede elegir una plantilla (**propuesta**): Leer un libro (todos los días), Hacer ejercicio (lunes, miércoles y viernes), Meditar (todos los días) y Estudiar (de lunes a viernes), o crear uno propio. Los datos de la plantilla se pueden editar.
- La pantalla Hoy muestra los hábitos que tocan ese día, el avance (por ejemplo, 2 de 4) y los marca como hechos.
- Cada hábito muestra su racha actual y, si la racha está en peligro, se destaca.

Criterios de aceptación:

- Dado que el usuario marca un hábito hoy, entonces queda registrado como cumplido ese día y puede desmarcarse.
- Dado que cumplió un hábito 3 días seguidos, entonces su racha es 3.
- Dado que pasó un día que le tocaba sin marcarlo, entonces la racha vuelve a 0.
- Dado que un hábito es de lunes, miércoles y viernes, entonces los martes y jueves no rompen su racha.
- Dado que el usuario elige una plantilla, entonces el formulario aparece con el nombre y los días de la plantilla.

### RF-05: Pantalla de inicio

Resume el día en una sola pantalla.

- Saludo con el nombre del usuario y, el día de su cumpleaños, una felicitación discreta.
- Tareas que vencen hoy o están vencidas.
- Eventos de hoy y de los próximos 2 días, destacando los importantes.
- Hábitos pendientes de marcar hoy y las rachas en peligro.
- Una sección "Lo que sigue" con lo próximo en orden.

Criterios de aceptación:

- Dado que existen datos de los tres módulos, cuando el usuario abre la app, entonces ve los tres resúmenes sin cambiar de pantalla.
- Dado que hay un evento importante en los próximos 2 días, entonces aparece destacado.
- Dado que no hay datos, entonces ve un mensaje que lo invita a crear su primera tarea, evento o hábito.

### RF-06: Reportes mensuales

El usuario consulta cómo le fue durante un mes. Es el requerimiento de **menor prioridad** entre los de uso diario: si falta tiempo, se recorta en este orden: reporte general, reporte de eventos, reporte de tareas. El reporte de hábitos es el último en recortarse.

- Una pantalla de Reportes con selector de mes (el actual y los anteriores con registros) y cuatro reportes.
- **General:** tareas hechas del total, eventos vividos, porcentaje de hábitos cumplidos, mejor racha y un mensaje breve.
- **Tareas:** gráfica de pastel con hechas, vencidas y próximas, y la lista de vencidas.
- **Eventos:** los que ya pasaron y los que vienen.
- **Hábitos:** porcentaje de cumplimiento del mes, mensaje según el rendimiento (RN-07), barra de avance por hábito con su racha y la mejor racha.
- Los reportes se calculan con los registros existentes, se muestran en pantalla y no se exportan.

Criterios de aceptación:

- Dado que hay registros en el mes, cuando el usuario abre un reporte, entonces ve las cifras de ese reporte.
- Dado que el cumplimiento de hábitos es de 80% o más, entonces el mensaje felicita al usuario por su constancia.
- Dado que el cumplimiento está entre 50% y 79%, entonces el mensaje lo anima a mejorar.
- Dado que el cumplimiento es menor de 50%, entonces el mensaje lo apoya para retomar el ritmo.
- Dado que no hay registros en el mes, entonces se indica que no hay datos y se invita a crear o marcar elementos.
- Dado que el usuario cambia de mes, entonces las cifras se recalculan para ese mes.

### RF-07: Bienvenida y perfil

Pantalla que aparece la primera vez que se abre la app. Reemplaza al inicio de sesión, que está fuera del alcance.

- Campos: nombre (obligatorio), cumpleaños (día y mes; opcional) y un campo opcional adicional reservado para el extra de cierre (RF-10).
- Casilla para aceptar los [términos de uso y el aviso de privacidad](Terminos-y-Privacidad.md) y botón Empezar.

Criterios de aceptación:

- Dado que falta el nombre o no se marcó la casilla, entonces el botón Empezar no se activa.
- Dado que el usuario completa el nombre y acepta los términos, cuando pulsa Empezar, entonces entra a Inicio y la app no vuelve a mostrar la bienvenida.
- Dado que el usuario ya aceptó los términos, entonces al reabrir la app va directo a Inicio.

### RF-08: Ajustes y borrado de datos

- El usuario puede cambiar su nombre y su cumpleaños.
- Puede activar o quitar los avisos y los adornos de fondo (pétalos).
- Puede instalar la app en su dispositivo desde Ajustes, cuando el navegador lo permita.
- "Borrar mis datos" elimina todo lo guardado y pide confirmación antes.

Criterios de aceptación:

- Dado que el usuario cambia su nombre, entonces el saludo de Inicio lo usa.
- Dado que pulsa "Borrar mis datos", entonces aparece un diálogo de confirmación que indica que no se puede deshacer.
- Dado que confirma, entonces se borran los datos y la app vuelve a la pantalla de Bienvenida.
- Dado que cancela, entonces no se borra nada.

### RF-09: Información

Pantalla con la descripción de la app, el resumen de qué datos se guardan, el acceso a los términos y la privacidad, y los créditos del proyecto.

Criterio de aceptación:

- Dado que el usuario abre Información y pulsa "Términos y privacidad", entonces ve el texto completo del documento.

### RF-10: Extra de cierre (opcional)

Al final del desarrollo se agrega una mascota animada (un kitsune, zorro de la mitología japonesa) y pétalos que caen de fondo. Es opcional, de la prioridad más baja y no cambia el funcionamiento de los demás requerimientos.

- Inicio: la mascota cambia de ánimo según el día (contenta, atenta si hay algo urgente o una racha en peligro, celebrando si cumpliste todos los hábitos de hoy, dormida si no hay nada pendiente) y se despierta al abrir la app. Al tocarla saluda y caen más pétalos.
- Tareas, Eventos y reportes de cumplimiento: una versión pequeña de la mascota comenta lo que se ve en esa pantalla (tareas vencidas, eventos cercanos, cumplimiento del mes según los rangos de RN-07).
- Hábitos: tiene una cola por cada día de la racha más larga, hasta nueve.
- Bienvenida: escena de la mascota bajo un cerezo, con un nombre opcional para ella.
- Ajustes: interruptores para la mascota y para los pétalos, y cambio de nombre.
- Se respeta la preferencia del sistema de reducir animaciones.

Criterio de aceptación:

- Dado que el extra está desactivado o no está disponible, entonces el resto de la app funciona igual.
- Dado que el usuario apaga la mascota en Ajustes, entonces deja de verse en Inicio y en Hábitos.

## 5. Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Una tarea está vencida si su fecha límite es anterior a hoy y no está completada. |
| RN-02 | La prioridad de una tarea es alta, media o baja; por defecto es media (**propuesta**). |
| RN-03 | La racha de un hábito es el número de días programados consecutivos cumplidos. Los días en que el hábito no toca no rompen la racha. Si se dejó pasar un día programado sin cumplir (sin contar hoy), la racha es 0. |
| RN-04 | El título o nombre de tareas, eventos y hábitos es obligatorio y tiene un máximo de 100 caracteres (**propuesta**). |
| RN-05 | Un evento requiere fecha y hora para guardarse. |
| RN-06 | El cumplimiento mensual es el total de días cumplidos de todos los hábitos entre el total de días posibles. Los días posibles de cada hábito son los días programados desde su fecha de inicio y, en el mes actual, hasta hoy. |
| RN-07 | El mensaje del reporte depende del cumplimiento mensual: 80% o más, felicitación; de 50% a 79%, ánimo; menos de 50%, apoyo (**propuesta**). |
| RN-08 | Avisos predeterminados de un evento: 1 día y 1 hora antes. Evento importante: 3 días, 1 día y 1 hora antes (**propuesta**). |
| RN-09 | La app solo guarda los datos del perfil (nombre, cumpleaños opcional, un nombre opcional para la mascota y los ajustes) y los que el usuario crea. No pide correo, contraseña, teléfono, ni datos de pago, y no usa la ubicación del dispositivo, y no envía datos fuera del dispositivo. |
| RN-10 | Los datos se conservan hasta que el usuario los elimine. Debe existir una opción para borrar todos los datos. |
| RN-11 | El usuario debe aceptar los [términos de uso y el aviso de privacidad](Terminos-y-Privacidad.md) antes de comenzar a usar la app. |
| RN-12 | Una racha está en peligro si es mayor que 0, el hábito toca hoy y todavía no se marcó (**propuesta**). |
| RN-13 | El fin de un evento no puede ser anterior a su inicio, y la fecha límite de una tarea no puede ser anterior a su fecha de inicio. |
| RN-14 | Un elemento vencido se marca con texto además de color, y un elemento por vencer es el que vence en los próximos 2 días (**propuesta**). |

## 6. Requerimientos no funcionales

| ID | Requerimiento | Cómo se verifica |
| --- | --- | --- |
| RNF-01 | La app funciona en Android, iOS y navegadores de escritorio. | Pruebas en al menos un celular y una computadora. |
| RNF-02 | La app se puede instalar y usar sin conexión. | Instalarla y abrirla con el internet apagado. |
| RNF-03 | La interfaz es sencilla y se adapta a pantallas de celular y de computadora. | Revisión en pantalla pequeña y grande. |
| RNF-04 | Los datos se conservan en el dispositivo al cerrar la app. | Crear datos, cerrar la app y volver a abrirla. |
| RNF-05 | Ningún estado se comunica solo con color, los botones tienen nombre accesible y los controles principales miden al menos 44 px . | Revisión de la interfaz con la lista de la sección 3 de [Diseno.md](Diseno.md). |
| RNF-06 | Los colores y tamaños salen de variables, para poder cambiar el aspecto en un solo lugar. | Revisar que el CSS use variables de `:root`. |

## 7. Datos que maneja la aplicación

Modelo guardado en el navegador (`localStorage`); la estructura exacta está en [Diseno.md](Diseno.md). El reporte mensual se calcula con estos datos y no se guarda.

| Entidad | Atributos |
| --- | --- |
| Perfil | nombre, cumpleaños (día y mes; opcional), nombre opcional de la mascota, fecha de aceptación de los términos, ajustes (avisos, adornos y mascota activados) |
| Tarea | id, título, fecha de inicio, fecha límite, prioridad, notas, completada |
| Evento | id, título, inicio (fecha y hora), fin (fecha y hora), lugar, notas, importante, avisos (lista de anticipaciones) |
| Hábito | id, nombre, días de la semana, hora, duración en minutos, fecha de inicio, fecha de fin, aviso, notas, fechas en que se cumplió |
| Notas rápidas | texto |

## 8. Restricciones y supuestos

Se mantienen las del charter: 3 semanas, una sola persona, sin servidor y sin presupuesto. Fuera del alcance: cuentas de usuario, sincronización entre dispositivos y publicación en tiendas de aplicaciones.

Una PWA no garantiza notificaciones con la app completamente cerrada en todos los dispositivos. Por eso los eventos próximos también se muestran dentro de la app (RF-05).

## 9. Trazabilidad con los objetivos del charter

| Objetivo específico del charter | Requerimientos relacionados |
| --- | --- |
| 3. Implementar tareas, hábitos y eventos | RF-01, RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-09 |
| 4. Instalar la app y usarla sin conexión | RNF-01, RNF-02 |
| 5. Probar cada módulo | Criterios de aceptación de RF-01 a RF-10 |

## 10. Decisiones tomadas

| Fecha | Tema | Decisión |
| --- | --- | --- |
| 6 de diciembre de 2026 | Formato del documento | El profesor no pidió una plantilla específica; se usa este formato. |
| 6 de diciembre de 2026 | Hábitos | Solo diarios en esta versión. |
| 6 de diciembre de 2026 | Avisos de eventos | Varios avisos por evento, con opción de marcarlos como importantes. |
| 6 de diciembre de 2026 | Reporte mensual | Se incluye como RF-06, con la prioridad más baja. |
| 7 de diciembre de 2026 | Pantalla inicial | No hay inicio de sesión (fuera del alcance del charter). Se usa una pantalla de Bienvenida con nombre, cumpleaños opcional y aceptación de términos. |
| 7 de diciembre de 2026 | Privacidad | Se redacta [Terminos-y-Privacidad.md](Terminos-y-Privacidad.md) y se agregan RN-09 a RN-11 y la entidad Perfil. La pantalla de Bienvenida se formaliza como RF-07. |
| 8 de diciembre de 2026 | Diseño de pantallas | Se pasan a diseño final los 11 bocetos hechos en Excalidraw y se completan las pantallas que faltaban. El análisis pasa a la versión 1.0. |
| 8 de diciembre de 2026 | Alcance | Se incorporan: calendario, notas rápidas, fecha de inicio y notas en tareas, fin y lugar en eventos, hábitos por días de la semana con plantillas, tres reportes más (general, tareas y eventos), Ajustes, Información y borrado de datos (RF-01 a RF-09). |
| 8 de diciembre de 2026 | Hábitos | Dejan de ser solo diarios: se eligen los días de la semana. Cambian RN-03 y RN-06. |
| 8 de diciembre de 2026 | Se quita | La foto de perfil queda fuera de la versión 1.0 (se usa un ícono de perfil). "Borrar cuenta" se renombra a "Borrar mis datos", porque no hay cuentas. |
| 8 de diciembre de 2026 | Estados | Se agregan rojo (vencido) y ámbar (por vencer) como colores de estado, siempre con texto. |
| 8 de diciembre de 2026 | Extra de cierre | Se agrega una mascota animada con pétalos de fondo (RF-10), de prioridad baja. |

Pendiente: confirmar con el profesor que el alcance ampliado es adecuado.
