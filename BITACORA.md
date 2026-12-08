# Bitácora del proyecto VindeX

Registro cronológico de lo que se ha hecho en el proyecto, para redactar el reporte final. Las horas están en hora de Ciudad de México. Cada cambio nuevo se agrega aquí con su fecha y hora.

## Dónde te quedaste

Última actualización: 8 de diciembre de 2026, 06:46 · documentación **v1.0** · implementación **etapa 4**.

- **Fase actual:** implementación (empezó el 8 de diciembre, antes de lo planeado).
- **Reportes (etapa 4):** índice con selector de mes (limitado al primer mes con datos y al mes actual) y cuatro reportes: general, tareas (pastel y vencidas), eventos (pasaron y por venir) y hábitos (porcentaje, mensaje por RN-07, barras y mejor racha). Meses sin datos muestran un aviso. 28 pruebas de reglas en verde.
- **Eventos y avisos (etapa 3):** lista con calendario, próximos y pasados, importantes destacados, formulario (inicio, fin, lugar, notas, importante, avisos con 1 hora, 1 día, 3 días y 1 semana), regla de avisos predeterminados (RN-08), avisos dentro de la app y notificaciones del navegador si se permiten, permisos en Ajustes y eventos próximos en Inicio. 23 pruebas de reglas en verde.
- **Hábitos (etapa 2):** pantalla Hoy con avance y marcado, rachas por días de la semana (RN-03), racha en peligro (RN-12), cuatro plantillas, formulario completo con validaciones, edición y borrado, e Inicio con las rachas en peligro. 16 pruebas de reglas en verde.
- **Ya funciona:** estructura del proyecto, almacenamiento en `localStorage`, rutas, menú lateral, Bienvenida (con términos y cumpleaños opcional), Tareas completas (crear, editar, completar, eliminar, calendario con marcas, filtro por día, resumen en pastel y notas rápidas), Inicio básico, Ajustes (perfil, avisos, adornos, instalar y "Borrar mis datos" con confirmación), Info y términos, y uso sin conexión (service worker). Pruebas: 9 pruebas de reglas de negocio con Node y un recorrido completo de la interfaz en un navegador, todo en verde.
- **Falta:** extra de cierre (RF-10), tipografía propia para uso sin conexión, probar en un celular real y publicar en GitHub Pages.
- **Extra de cierre:** hecho (etapa 5).
- **Pruebas:** `docs/Plan-de-Pruebas.md` con trazabilidad; 30 pruebas de reglas y 67 comprobaciones de interfaz, todas correctas. Faltan las manuales en dispositivos reales (M-01 a M-09).
- **Orden sugerido:** publicación en GitHub Pages → pruebas en celular (M-01 a M-09) → tipografía propia → extra de cierre.
- **Pendiente de ti:** confirmar el alcance con el profesor, revisar los valores marcados como propuesta, activar GitHub Pages (Settings > Pages) y crear la etiqueta `v1.0`.
- **Fecha de presentación:** 26 de diciembre de 2026.

## Registro de cambios

| Fecha | Hora | Fase | Qué se hizo | Constancia |
| --- | --- | --- | --- | --- |
| 5 dic 2026 | 18:36 | Planeación | Se plantea un proyecto de desarrollo de software para presentar en 3 semanas, sin idea definida. Se revisan ideas viables. | Conversación con Claude |
| 5 dic 2026 | 18:40 | Planeación | Se aclara que es un trabajo universitario individual y que se tienen conocimientos básicos de HTML, CSS, JavaScript, Python y SQL. Se recomienda un proyecto sencillo con HTML, CSS y JavaScript. | Conversación con Claude |
| 5 dic 2026 | 18:46 | Planeación | Se decide que sea una app multiplataforma. Se elige una PWA en lugar de Flutter, React Native o Electron, porque usa lo que ya se conoce. | Conversación con Claude |
| 5 dic 2026 | 18:50 | Planeación | Se define la idea: recordar pendientes, programar eventos, y combinar lista de tareas con registro de hábitos. | Conversación con Claude |
| 5 dic 2026 | 18:53 | Inicio | Se indica que todo debe seguir el ciclo de vida del software. Se empieza por el análisis de requerimientos y el Project Charter. | Conversación con Claude |
| 5 dic 2026 | 18:53 a 19:21 | Inicio | Primer borrador del Project Charter (11 secciones), con cronograma, riesgos y criterios de éxito. | Documento en Claude |
| 5 dic 2026 | 19:21 | Inicio | El proyecto recibe el nombre VindeX y se actualiza el charter. | Documento en Claude |
| 5 dic 2026 | 19:23 | Inicio | Se sube una copia del charter a Google Docs. Después se decide usar GitHub como versión oficial. | Google Docs (ya no es la versión oficial) |
| 5 dic 2026 | 19:33 | Inicio | Se crea el repositorio `luisg002/VindeX` en GitHub. | Commit `1289e35` |
| 5 dic 2026 | 19:34 a 19:48 | Inicio | Se conecta la cuenta de GitHub a Claude y se accede al repositorio privado. | Conversación con Claude |
| 5 dic 2026 | 19:49 | Inicio | Se suben el README inicial y `docs/Project-Charter.md`. | Commit `6b87ab4` |
| 6 dic 2026 | 23:15 | Inicio | Luis Gerardo completa en el charter su nombre, la materia, el profesor, la universidad y la fecha de presentación (26 de diciembre). | Commit `42699ee` |
| 6 dic 2026 | 23:16 | Inicio | Se actualiza el nombre del autor en el README. | Commit `404256c` |
| 6 dic 2026 | 23:17 | Análisis | Primer borrador del análisis de requerimientos (versión 0.1): historias de usuario, requerimientos funcionales y no funcionales, reglas de negocio y datos. | Commit `5d814b3` |
| 6 dic 2026 | 23:21 | Análisis | Se confirma que el profesor no pidió una plantilla específica y que la versión oficial de los documentos es la de GitHub. | Conversación con Claude |
| 6 dic 2026 | 23:41 | Análisis | Se explica para qué sirven las preguntas abiertas del análisis. | Conversación con Claude |
| 6 dic 2026 | 23:43 | Análisis | Se deciden tres cambios: varios avisos por evento (con evento importante), hábitos solo diarios y reporte mensual de hábitos con mensaje según el rendimiento. | Conversación con Claude |
| 6 dic 2026 | 23:46 | Análisis | Se actualiza el análisis a la versión 0.2 (RF-03, RF-04, RF-05 y nuevo RF-06). El charter y el README se alinean con los cambios. Las preguntas abiertas pasan a ser un registro de decisiones. | Commit `846b281` |
| 7 dic 2026 | 00:07 | Diseño | Se pide esta bitácora y se inicia la fase de diseño. | Este archivo |
| 7 dic 2026 | 00:12 a 00:13 | Diseño | Se decide aprender a hacer bocetos de pantalla y usar una herramienta. Se recomienda Excalidraw. | Conversación con Claude |
| 7 dic 2026 | 00:41 | Diseño | Se propone agregar un elemento visual extra y opcional, que quedará de sorpresa para la presentación. | Conversación con Claude |
| 7 dic 2026 | 00:43 | Diseño | Se aclara que el extra se tratará como un requerimiento funcional de prioridad baja. | Conversación con Claude |
| 7 dic 2026 | 00:55 | Diseño | Se comparte el boceto de la pantalla de Inicio. Se decide que el fondo lleve pétalos de sakura como adorno. | Conversación con Claude |
| 7 dic 2026 | 01:10 | Diseño | Se acuerda que el elemento visual extra debe ser una ilustración y no figuras armadas con código. Se listan las 8 etapas del diseño visual y se avisa que un "Login" queda fuera del alcance del charter. | Conversación con Claude |
| 7 dic 2026 | 01:25 | Diseño | Se decide hacer términos de uso y aviso de privacidad: la app guarda nombre, cumpleaños opcional y los datos que cree el usuario, todo en el dispositivo. Se redacta `docs/Terminos-y-Privacidad.md`. El análisis pasa a la versión 0.3 con la entidad Perfil y las reglas RN-09 a RN-11. | Este archivo y `docs/Terminos-y-Privacidad.md` |
| 8 dic 2026 | 03:20 | Diseño | Se prueban ilustraciones para el extra de cierre. Se aclara que hacen falta imágenes con el mismo encuadre y una licencia de uso. | Conversación con Claude |
| 8 dic 2026 | 03:21 a 03:25 | Diseño | Se prueba una hoja de ilustraciones y se detecta que parece de un banco de imágenes de pago, así que no se sube al repositorio. | Fuera del repositorio |
| 8 dic 2026 | 03:25 a 03:30 | Diseño | Se comparten los bocetos de Login, Página principal y Menú. Se rediseñan con la paleta morado, lila y rosa. Cambios propuestos: Login pasa a Bienvenida con casilla de términos, "Borrar cuenta" pasa a "Borrar mis datos" y el menú suma Inicio y Ajustes. | Lienzo de diseño en Claude |
| 8 dic 2026 | 03:31 | Diseño | Se aprueba el rediseño. Decisión: se sigue diseñando con la gama de colores actual y, al final, se aplica la paleta morado, lila y rosa. | Conversación con Claude |
| 8 dic 2026 | 03:32 | Diseño | Se explica la licencia de uso de imágenes: el banco de imágenes de pago no se puede usar. Se proponen alternativas (imágenes libres o ilustraciones propias). | Conversación con Claude |
| 8 dic 2026 | 03:45 a 03:50 | Diseño | Se generan ilustraciones propias con una herramienta de imágenes y se separan en cuadros. Se detectan dos estilos de dibujo distintos. Los cuadros no se suben al repositorio hasta revisar los términos de la herramienta. | Fuera del repositorio |
| 8 dic 2026 | 06:06 | Diseño | Se comparte el tablero de Excalidraw con 11 pantallas hechas por el estudiante (Tareas, Nueva tarea, Eventos, Nuevo evento, Hábitos, Nuevo hábito, cuatro reportes, Info y Ajustes). Se pide pasarlas al diseño final con la paleta morado, lila y rosa, crear plantillas y pantallas que falten y mejorar lo necesario. Se confirma que la hoja de ilustraciones de la versión anterior tiene marca de agua de un banco de imágenes: no se usa. | Tablero de Excalidraw del estudiante |
| 8 dic 2026 | 06:07 a 06:12 | Diseño | Se arma la hoja de estilos compartida `vindex.css` (colores en variables, botones, campos, chips, días, interruptores, tarjetas, insignias, calendario, diálogo, aviso y menú). Se rediseñan Tareas y se suman estados de color para vencido (frambuesa) y por vencer (ámbar). | Lienzo de diseño en Claude |
| 8 dic 2026 | 06:12 a 06:20 | Diseño | Lienzo completo con 18 pantallas más la del extra de cierre y una hoja de componentes: Bienvenida, Inicio, Menú, Tareas, Nueva tarea, Eventos, Nuevo evento, Hábitos, Escoger o crear hábito, Nuevo hábito, Reportes (índice, general, tareas, eventos, hábitos), Info, Ajustes y Borrar mis datos. Se reemplazan las imágenes de banco de imágenes por ilustraciones propias. Mejoras: botones de regreso, etiquetas de accesibilidad, mensajes de ánimo en el reporte de hábitos según el porcentaje y diálogo de confirmación para borrar los datos. | Lienzo de diseño en Claude |
| 8 dic 2026 | 06:22 a 06:30 | Diseño | Se pide actualizar los documentos y subirlos como versión 1.0, dejando el extra de cierre como sorpresa. Se actualizan el análisis (v1.0, RF-07 a RF-10, RN-12 a RN-14, RNF-05 y RNF-06), el charter, los términos y la privacidad, y se reescribe `docs/Diseno.md`. Se agrega `docs/diseno/vindex.css`. Se corrige el conteo de pantallas (18 más la del extra, no 21). Se sube como versión 1.0. La etiqueta y el release `v1.0` los crea el autor desde GitHub, porque esta sesión no tiene permiso. | Commit de la versión 1.0 en `main` |
| 8 dic 2026 | 06:32 a 06:38 | Implementación | Se inicia la implementación. Se crean `index.html`, estilos, `store.js`, `models.js`, rutas, menú, Bienvenida, Tareas con calendario, Ajustes, Info, manifest, íconos y service worker. Se escriben 9 pruebas de reglas de negocio y se prueba la interfaz completa en un navegador (validaciones, persistencia, escape de texto, borrado de datos y uso sin conexión). Hallazgo: el botón de instalar quedaba visible aunque tenía el atributo hidden; se corrigió. | Commits de la etapa 1 |
| 8 dic 2026 | 06:38 a 06:40 | Implementación | Etapa 2: módulo de hábitos. Reglas de racha por días de la semana, racha en peligro, plantillas, validaciones, pantallas Hoy, Escoger y Nuevo o Editar, y rachas en peligro en Inicio. Se agregan 7 pruebas (16 en total) y un recorrido de la interfaz en navegador. | Commits de la etapa 2 |
| 8 dic 2026 | 06:40 a 06:42 | Implementación | Etapa 3: eventos y avisos. Calendario compartido con Tareas, formulario con validaciones (RN-05 y RN-13), avisos predeterminados e importantes (RN-08), revisor de avisos cada 30 segundos con registro para no repetirlos, notificaciones del navegador opcionales, eventos próximos en Inicio. 7 pruebas nuevas (23 en total) y recorrido de la interfaz en navegador sin errores. | Commits de la etapa 3 |
| 8 dic 2026 | 06:42 a 06:44 | Implementación | Etapa 4: reportes. Reglas de cumplimiento mensual (RN-06), mensaje por rango (RN-07), reportes de tareas y eventos por mes, selector de mes y las cinco pantallas. 5 pruebas nuevas (28 en total) y recorrido de la interfaz verificado con datos de ejemplo (cifras comprobadas a mano: 9 de 17 días = 53%). | Commits de la etapa 4 |
| 8 dic 2026 | 06:46 | Pruebas | Se escribe el plan de pruebas con trazabilidad por requerimiento y un recorrido automático de la interfaz con fecha fija (57 comprobaciones). Resultado: todo correcto. Quedan 9 pruebas manuales en dispositivos reales. | `docs/Plan-de-Pruebas.md`, `tests/ui/recorrido.py` |
| 8 dic 2026 | 07:04 | Publicación y ajuste | Release v1.0 creada por el autor en GitHub. GitHub Pages activado desde main (/ raíz); la app abre en luisg002.github.io/VindeX. Los pétalos de fondo ahora se mueven despacio (se quietan si el sistema pide menos animación). Caché del service worker v5. | css/app.css, sw.js |
| 8 dic 2026 | 07:09 | Implementación Etapa 5 | Extra de cierre (RF-10): mascota animada con estados (Inicio), colas por racha (Hábitos), escena en la Bienvenida, nombre opcional e interruptor en Ajustes; pétalos que caen de fondo y lluvia al celebrar. 38 cuadros WebP (480 KB) guardados para uso sin conexión. 30 pruebas de reglas y 64 de interfaz, todas correctas. | js/ui/kitsune.js, js/ui/petalos.js, assets/kitsune/, sw.js (caché v6) |
| 8 dic 2026 | 07:23 | Extra de cierre ampliado | La mascota también comenta en Tareas, Eventos y en los reportes general y de hábitos (versión pequeña). 67 comprobaciones de interfaz correctas. | js/ui/kitsune.js, tareas.js, eventos.js, reportes.js |

## Cómo usar esta bitácora en el reporte final

| Sección del reporte | De dónde sale |
| --- | --- |
| Introducción y justificación | `docs/Project-Charter.md`, secciones 1 a 3 |
| Alcance, riesgos y cronograma | `docs/Project-Charter.md`, secciones 4, 6 y 9 |
| Análisis de requerimientos | `docs/Analisis-Requerimientos.md` |
| Privacidad y términos de uso | `docs/Terminos-y-Privacidad.md` |
| Diseño | `docs/Diseno.md` y `docs/diseno/vindex.css` |
| Implementación | Código fuente y el historial de commits en GitHub |
| Pruebas | `docs/Plan-de-Pruebas.md` y `tests/` |
| Proceso seguido y decisiones | Esta bitácora |
