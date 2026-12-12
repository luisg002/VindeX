# VindeX

Organizador personal multiplataforma (PWA) que reúne **tareas**, **eventos con aviso** y **hábitos con rachas** en un solo lugar. Proyecto individual de la materia Desarrollo de Software, desarrollado siguiendo el ciclo de vida del software.

**Aplicación:** <https://luisg002.github.io/VindeX/>

## Justificación

**Necesidad:** los pendientes, las citas y los hábitos suelen llevarse en herramientas separadas (notas, calendario, alarmas), lo que provoca olvidos y falta de seguimiento.

**Propósito:** reunirlos en una sola app sencilla y gratuita que muestre qué toca hoy, avise varias veces antes de un evento y registre la constancia de los hábitos.

**Por qué esta forma:** como PWA sin cuentas ni servidor funciona en celular y computadora, se instala sin tienda, sirve sin conexión y deja los datos en el dispositivo del usuario. Además permite aplicar el ciclo de vida del software a un producto real. El detalle está en el [Project Charter](docs/Project-Charter.md#2-justificación).

## Objetivo y alcance

**Objetivo:** que una persona organice su día y mantenga su constancia desde un solo lugar, sin cuentas ni internet.

**Incluye:** tareas con calendario, eventos con varios avisos, hábitos con rachas, resumen del día, reportes mensuales, perfil y borrado de datos, instalación como app y uso sin conexión.

**No incluye:** cuentas ni sincronización entre dispositivos, servidor o nube, exportar o importar datos, compartir con otras personas, tiendas de aplicaciones y alarmas garantizadas con la app cerrada. El detalle está en el [análisis de requerimientos](docs/Analisis-Requerimientos.md#1-objetivo-y-alcance-de-vindex).

## Estado

Versión **1.1** · implementación completa · pruebas automáticas correctas (30 de reglas de negocio y 67 comprobaciones de interfaz) · pruebas manuales en dispositivos reales pendientes. Presentación: 26 de diciembre de 2026.

| Fase | Estado |
| --- | --- |
| Inicio (Project Charter) | Completa |
| Análisis de requerimientos | Completo |
| Diseño | Completo |
| Implementación | Completa |
| Pruebas | Automáticas completas; manuales pendientes |
| Entrega y publicación | App publicada en GitHub Pages |

## Funciones

- **Tareas:** crear, editar, completar y eliminar, con fechas, prioridad y notas, calendario mensual y resumen.
- **Eventos:** inicio, fin, lugar y notas, varios avisos antes del evento y marca de importante.
- **Hábitos:** plantillas, días de la semana, registro diario, rachas y aviso de racha en peligro.
- **Reportes mensuales:** general, de tareas, de eventos y de hábitos, con un mensaje según el cumplimiento.
- **Inicio:** resumen del día con tareas, eventos, hábitos y cumpleaños.
- **Perfil y privacidad:** bienvenida, ajustes y borrado de todos los datos. Sin cuentas ni servidor.
- **Multiplataforma:** instalable en Android, iOS y escritorio, con funcionamiento sin conexión.
- **Extra de cierre:** mascota animada (kitsune) que reacciona al día, con una cola por día de racha, y pétalos de fondo.

## Tecnologías

HTML, CSS y JavaScript sin librerías. Datos en `localStorage`. PWA con manifest y service worker. Publicación en GitHub Pages.

## Ejecutar y probar

```
python3 -m http.server 8080       # abrir http://localhost:8080
npm test                          # reglas de negocio (Node)
npm run test:ui                   # interfaz (Playwright y Chrome, con el servidor encendido)
```

La app debe servirse por http; no funciona abriendo el archivo directamente.

## Estructura

```
index.html, manifest.json, sw.js
css/      estilos (vindex.css: sistema de diseño; app.css: ajustes de la app)
js/       app.js (rutas), store.js (datos), models.js (reglas), avisos.js, util.js, ui/ (pantallas)
assets/   cuadros de animación de la mascota
tests/    reglas de negocio y recorrido de interfaz
docs/     documentación
```

## Documentación

- [Project Charter](docs/Project-Charter.md)
- [Análisis de requerimientos](docs/Analisis-Requerimientos.md)
- [Diseño](docs/Diseno.md) y [hoja de estilos](docs/diseno/vindex.css)
- [Plan y resultados de pruebas](docs/Plan-de-Pruebas.md)
- [Términos de uso y aviso de privacidad](docs/Terminos-y-Privacidad.md)
- [Bitácora del proyecto](BITACORA.md)

## Autor

Luis Gerardo Bañuelos Hurtado · Universidad Multitécnica Profesional de Manzanillo
