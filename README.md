# VindeX

Organizador personal multiplataforma (PWA) que reúne **tareas**, **eventos con aviso** y **hábitos con rachas** en un solo lugar. Proyecto individual de la materia Desarrollo de Software, desarrollado siguiendo el ciclo de vida del software.

**Aplicación:** <https://luisg002.github.io/VindeX/>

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
