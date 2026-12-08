# Bitácora del proyecto VindeX

Registro cronológico de lo que se ha hecho en el proyecto, para redactar el reporte final. Las horas están en hora de Ciudad de México. Cada cambio nuevo se agrega aquí con su fecha y hora.

## Dónde te quedaste

Última actualización: 8 de diciembre de 2026, 03:50.

- **Fase actual:** diseño (la fase de análisis quedó cerrada).
- **Ya está hecho:** Project Charter, análisis de requerimientos (versión 0.3, con RF-01 a RF-06, RNF-01 a RNF-04 y reglas de privacidad RN-09 a RN-11), términos de uso y aviso de privacidad (borrador 0.1), repositorio en GitHub y bitácora.
- **Decisiones tomadas:** app PWA con HTML, CSS y JavaScript; datos en el navegador; eventos con varios avisos y opción de importante; hábitos solo diarios; reporte mensual de hábitos como función de menor prioridad; GitHub como versión oficial de los documentos.
- **Diseño en curso:** bocetos de cuatro pantallas (Bienvenida, Inicio, Menú y Mascota), ya rediseñados con la paleta del kitsune (morado, lila y rosa). La mascota usa cinco poses de una hoja de dibujos en línea, con cinco estados (contento, tranquilo, celebrando, preocupado y dormido) y pétalos de sakura. La mascota y la pantalla de Bienvenida se registrarían como requerimientos (RF-07 y siguientes) cuando se apruebe el diseño.
- **Mascota:** ahora se anima con seis hojas de bocetos generadas con una herramienta de imágenes (cuadros separados en una vista previa). Falta elegir un solo estilo de dibujo y revisar los términos de uso de la herramienta que las generó antes de subirlas al repositorio.
- **Licencia:** la hoja de zorros anterior parecía de un banco de imágenes de pago y ya no se usa.
- **Pendiente de ti:** revisar los valores marcados como propuesta (porcentajes de los mensajes del reporte, tiempos de aviso de los eventos), aprobar o ajustar el diseño del zorro y completar el boceto de Inicio.
- **Fecha de presentación:** 26 de diciembre de 2026.
- **Siguiente paso:** ajustar el boceto de Inicio, aprobar el diseño del zorro y escribir `docs/Diseno.md` con arquitectura, datos, pantallas y bocetos.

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
| 7 dic 2026 | 00:41 | Diseño | Se propone agregar una mascota interactiva con forma de kitsune. | Conversación con Claude |
| 7 dic 2026 | 00:43 | Diseño | Se aclara que la mascota sería un requerimiento funcional (lo que la app hace) de prioridad baja. Se presenta la primera versión del diseño del zorro. | Conversación con Claude |
| 7 dic 2026 | 00:55 | Diseño | Se comparte el boceto de la pantalla de Inicio. Se decide que el usuario le pone nombre a la mascota y que el fondo lleve pétalos de sakura. Se rediseña el zorro con cuello y más detalle (versión 2). | Conversación con Claude |
| 7 dic 2026 | 01:10 | Diseño | Se rechaza el zorro hecho con figuras: se quiere una sola ilustración animada. Se proponen tres caminos (animación lista en Lottie o Rive, ilustraciones generadas con animación en CSS, o hecha a mano). Se listan las 8 etapas del diseño visual y se avisa que un "Login" queda fuera del alcance del charter. | Conversación con Claude |
| 7 dic 2026 | 01:25 | Diseño | Se decide hacer términos de uso y aviso de privacidad: la app guarda nombre, cumpleaños opcional, nombre de la mascota y los datos que cree el usuario, todo en el dispositivo. Se redacta `docs/Terminos-y-Privacidad.md`. El análisis pasa a la versión 0.3 con la entidad Perfil y las reglas RN-09 a RN-11. | Este archivo y `docs/Terminos-y-Privacidad.md` |
| 8 dic 2026 | 03:20 | Diseño | Se pide animar un zorro a partir de fotos en distintas poses. Se aclara que hacen falta poses con el mismo encuadre y una licencia de uso. | Conversación con Claude |
| 8 dic 2026 | 03:21 a 03:25 | Diseño | Se comparte una hoja con cinco poses de zorro en línea. Se separan las poses, se les da color morado y se arma una vista previa animada con cinco estados y pétalos de sakura. Se advierte que la hoja parece de pago y no se sube al repositorio hasta confirmar la licencia. | Archivo `VindeX-kitsune-demo.html` (fuera del repositorio) |
| 8 dic 2026 | 03:25 a 03:30 | Diseño | Se comparten los bocetos de Login, Página principal, Menú y Mascota. Se rediseñan con los colores del kitsune. Cambios propuestos: Login pasa a Bienvenida con casilla de términos, "Borrar cuenta" pasa a "Borrar mis datos" y el menú suma Inicio y Ajustes. | Lienzo de diseño en Claude |
| 8 dic 2026 | 03:31 | Diseño | Se aprueba el rediseño con los colores del kitsune. Decisión: se sigue diseñando con la gama de colores actual y, al final, se aplica la paleta del kitsune (morado, lila y rosa). | Conversación con Claude |
| 8 dic 2026 | 03:32 | Diseño | Se explica la licencia de uso de imágenes: la hoja de zorros parece de un banco de imágenes de pago. Se proponen alternativas (imágenes libres o generar el propio kitsune). | Conversación con Claude |
| 8 dic 2026 | 03:45 a 03:50 | Diseño | Se generan seis hojas de bocetos del zorro con una herramienta de imágenes (escena bajo el cerezo, nueve colas, poses sentado, acciones, despertar y salto). Se separan los cuadros (54) y se arma una vista previa animada cuadro por cuadro con siete estados: contento, atento, celebrando, dormido, despertar, bajo el cerezo y colas por racha. Se detecta que las hojas tienen dos estilos de dibujo distintos. | Archivo `VindeX-kitsune-animado.html` (fuera del repositorio) |
| 8 dic 2026 | 06:06 | Diseño | Se comparte el tablero de Excalidraw con 11 pantallas hechas por el estudiante (Tareas, Nueva tarea, Eventos, Nuevo evento, Hábitos, Nuevo hábito, cuatro reportes, Info y Ajustes). Se pide pasarlas al diseño final con los colores del kitsune, crear plantillas y pantallas que falten y mejorar lo necesario. Se confirma que la hoja de zorros de la versión anterior tiene marca de agua de un banco de imágenes: no se usa. | Tablero de Excalidraw del estudiante |
| 8 dic 2026 | 06:10 a 09:15 | Diseño | Se arma la hoja de estilos compartida `vindex.css` (colores en variables, botones, campos, chips, días, interruptores, tarjetas, insignias, calendario, diálogo, aviso y menú). Se rediseñan Tareas y se suman estados de color para vencido (frambuesa) y por vencer (ámbar). | Lienzo de diseño en Claude |
| 8 dic 2026 | 09:15 a 12:15 | Diseño | Lienzo completo con 21 pantallas y una hoja de componentes: Bienvenida, Inicio, Menú, Mascota, Tareas, Nueva tarea, Eventos, Nuevo evento, Hábitos, Escoger o crear hábito, Nuevo hábito, Reportes (índice, general, tareas, eventos, hábitos), Info, Ajustes y Borrar mis datos. Se reemplazan las imágenes del zorro de banco de imágenes por los cuadros propios. Mejoras: botones de regreso, etiquetas de accesibilidad, mensajes de ánimo en el reporte de hábitos según el porcentaje y diálogo de confirmación para borrar los datos. | Lienzo de diseño en Claude |

## Cómo usar esta bitácora en el reporte final

| Sección del reporte | De dónde sale |
| --- | --- |
| Introducción y justificación | `docs/Project-Charter.md`, secciones 1 a 3 |
| Alcance, riesgos y cronograma | `docs/Project-Charter.md`, secciones 4, 6 y 9 |
| Análisis de requerimientos | `docs/Analisis-Requerimientos.md` |
| Privacidad y términos de uso | `docs/Terminos-y-Privacidad.md` |
| Diseño | `docs/Diseno.md` (borrador) |
| Implementación | Código fuente y el historial de commits en GitHub |
| Pruebas | Plan y resultados de pruebas (pendiente) |
| Proceso seguido y decisiones | Esta bitácora |
