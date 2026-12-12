# Bitácora del proyecto VindeX

Registro cronológico del proyecto, para redactar el reporte final. Horas en hora de Ciudad de México.

## Estado actual

Última actualización: 12 de diciembre de 2026, 10:43 · documentación **v1.2** · implementación **completa**.

- **Hecho:** análisis, diseño, implementación (tareas, eventos con avisos, hábitos con rachas, reportes, ajustes, extra de cierre) y publicación en GitHub Pages. 30 pruebas de reglas y 67 comprobaciones de interfaz correctas.
- **Pendiente:** pruebas manuales en dispositivos reales (M-01 a M-09 del [plan de pruebas](docs/Plan-de-Pruebas.md)), tipografía incluida en el proyecto, área táctil de selectores pequeños, revisión en escritorio y confirmación del alcance con el profesor.
- **Presentación:** 26 de diciembre de 2026.

## Registro de cambios

| Fecha | Hora | Fase | Qué se hizo | Constancia |
| --- | --- | --- | --- | --- |
| 5 dic 2026 | 18:36 a 18:53 | Planeación | Se define el proyecto: trabajo individual de 3 semanas, con conocimientos básicos de HTML, CSS y JavaScript. Se elige una PWA por usar lo que ya se conoce. Idea: tareas, eventos y hábitos en una sola app. | Conversación con Claude |
| 5 dic 2026 | 18:53 a 19:49 | Inicio | Project Charter, nombre VindeX, repositorio en GitHub y primer README. | Commits `1289e35`, `6b87ab4` |
| 6 dic 2026 | 23:15 a 23:17 | Inicio | Se completan los datos del autor, la materia, el profesor y la fecha de presentación. Primer borrador del análisis de requerimientos (v0.1). | Commits `42699ee`, `404256c`, `5d814b3` |
| 6 dic 2026 | 23:43 a 23:46 | Análisis | Varios avisos por evento (con evento importante), reporte mensual de hábitos con mensaje según el rendimiento. Análisis v0.2. | Commit `846b281` |
| 7 dic 2026 | 00:07 a 01:25 | Diseño | Inicio del diseño: bocetos en Excalidraw, pétalos de fondo, extra de cierre como requerimiento opcional, y términos de uso y privacidad (RN-09 a RN-11). Análisis v0.3. | Commits `73743c1`, `30adac2` |
| 8 dic 2026 | 03:20 a 03:50 | Diseño | Pruebas de ilustraciones propias para el extra de cierre; rediseño de Login, Inicio y Menú con la paleta morado, lila y rosa. | Lienzo de diseño |
| 8 dic 2026 | 06:06 a 06:20 | Diseño | Diseño final: hoja de estilos compartida y 18 pantallas (más hoja de componentes) a partir de los 11 bocetos del autor. | Lienzo de diseño |
| 8 dic 2026 | 06:22 a 06:30 | Diseño | Análisis v1.0 (RF-07 a RF-10, RN-12 a RN-14, RNF-05 y RNF-06), charter, términos y diseño actualizados. Versión 1.0 publicada. | Commit `bafbf4d` |
| 8 dic 2026 | 06:32 a 06:38 | Implementación | Etapa 1: estructura, almacenamiento, rutas, menú, Bienvenida, Tareas con calendario, Ajustes, Info, manifest, íconos y service worker. | Commit `03a7377` |
| 8 dic 2026 | 06:38 a 06:40 | Implementación | Etapa 2: hábitos con rachas por día de la semana, racha en peligro y plantillas. | Commit `bef1b8d` |
| 8 dic 2026 | 06:40 a 06:42 | Implementación | Etapa 3: eventos, avisos (RN-08), notificaciones del navegador y eventos próximos en Inicio. | Commit `b24e058` |
| 8 dic 2026 | 06:42 a 06:44 | Implementación | Etapa 4: reportes mensuales (RN-06 y RN-07). | Commit `b34ed73` |
| 8 dic 2026 | 06:46 | Pruebas | Plan de pruebas con trazabilidad y recorrido automático de la interfaz. | Commit `3385c6d` |
| 8 dic 2026 | 07:04 | Publicación | Release v1.0 en GitHub y publicación en GitHub Pages. Pétalos de fondo con movimiento. | Commit `5657bac` |
| 8 dic 2026 | 07:09 | Implementación | Etapa 5: extra de cierre (mascota animada con estados, colas por racha, escena de bienvenida, ajustes) y pétalos que caen. | Commit `f195e47` |
| 8 dic 2026 | 07:23 | Implementación | La mascota comenta también en Tareas, Eventos y reportes de cumplimiento. | Commit `24a53a0` |
| 8 dic 2026 | 07:37 | Documentación | Revisión de toda la documentación (v1.1). | Commit `a8dc612` |
| 12 dic 2026 | 10:30 | Documentación | Se agrega la justificación al charter (necesidad, razones del proyecto, por qué una PWA y propósito) y un resumen en el README (v1.2). | Commit `a193f38` |
| 12 dic 2026 | 10:43 | Documentación | Objetivo y alcance de la aplicación en el análisis de requerimientos (v1.2) y resumen en el README. | Este commit |

## Uso de esta bitácora en el reporte final

| Sección del reporte | Fuente |
| --- | --- |
| Introducción, alcance, riesgos y cronograma | `docs/Project-Charter.md` |
| Análisis de requerimientos | `docs/Analisis-Requerimientos.md` |
| Privacidad y términos de uso | `docs/Terminos-y-Privacidad.md` |
| Diseño | `docs/Diseno.md` y `docs/diseno/vindex.css` |
| Implementación | Código fuente e historial de commits |
| Pruebas | `docs/Plan-de-Pruebas.md` y `tests/` |
| Proceso y decisiones | Esta bitácora |
