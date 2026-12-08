# Bitácora del proyecto VindeX

Registro cronológico de lo que se ha hecho en el proyecto, para redactar el reporte final. Las horas están en hora de Ciudad de México. Cada cambio nuevo se agrega aquí con su fecha y hora.

## Dónde te quedaste

Última actualización: 8 de diciembre de 2026, 06:30 · **Versión 1.0**.

- **Fase actual:** diseño terminado. Sigue la implementación.
- **Ya está hecho (v1.0):** Project Charter, análisis de requerimientos (RF-01 a RF-10, RNF-01 a RNF-06 y reglas RN-01 a RN-14), términos de uso y aviso de privacidad, `docs/Diseno.md` (pantallas, sistema visual, componentes, estructura técnica y datos), hoja de estilos `docs/diseno/vindex.css`, repositorio en GitHub y bitácora.
- **Diseño:** 18 pantallas, la del extra de cierre y una hoja de componentes, hechas a partir de los 11 bocetos de Excalidraw del autor. Viven en un lienzo de diseño en Claude; en el repositorio queda el mapa de pantallas y la hoja de estilos.
- **Decisiones tomadas:** app PWA con HTML, CSS y JavaScript; datos en el navegador; eventos con varios avisos; hábitos por días de la semana con plantillas; cuatro reportes mensuales; Bienvenida en lugar de inicio de sesión; "Borrar mis datos" con confirmación; foto de perfil fuera de la v1.0; GitHub como versión oficial.
- **Extra de cierre:** se agrega al final y se presenta el día de la entrega (RF-10, prioridad más baja).
- **Pendiente de ti:** confirmar con el profesor que el alcance ampliado es adecuado, revisar los valores marcados como propuesta, y revisar los términos de la herramienta de imágenes antes de subir ilustraciones al repositorio.
- **Fecha de presentación:** 26 de diciembre de 2026.
- **Siguiente paso:** implementación (11 al 19 de diciembre). Orden sugerido: estructura y almacenamiento, Bienvenida, tareas, hábitos, eventos con avisos, Inicio, reportes, Ajustes, PWA y pruebas.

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

## Cómo usar esta bitácora en el reporte final

| Sección del reporte | De dónde sale |
| --- | --- |
| Introducción y justificación | `docs/Project-Charter.md`, secciones 1 a 3 |
| Alcance, riesgos y cronograma | `docs/Project-Charter.md`, secciones 4, 6 y 9 |
| Análisis de requerimientos | `docs/Analisis-Requerimientos.md` |
| Privacidad y términos de uso | `docs/Terminos-y-Privacidad.md` |
| Diseño | `docs/Diseno.md` y `docs/diseno/vindex.css` |
| Implementación | Código fuente y el historial de commits en GitHub |
| Pruebas | Plan y resultados de pruebas (pendiente) |
| Proceso seguido y decisiones | Esta bitácora |
