# VindeX

Organizador personal multiplataforma (PWA) que reúne **tareas pendientes**, **eventos con recordatorio** y **hábitos con rachas** en un solo lugar. Proyecto universitario desarrollado en 3 semanas, siguiendo el ciclo de vida del software.

## Estado del proyecto

Versión **1.0** de la documentación · fase actual: **implementación** (diciembre de 2026). La app ya corre: Bienvenida, Tareas con calendario, Hábitos con rachas, Eventos con avisos, Reportes, Ajustes, Info y uso sin conexión. Incluye el extra de cierre (mascota animada y pétalos). Falta probar en celular.

| Fase | Estado |
| --- | --- |
| Inicio (Project Charter) | Hecho |
| Análisis de requerimientos | Hecho |
| Diseño | Hecho |
| Implementación | Hecha (etapas 1 a 5: base, Bienvenida, Tareas, Hábitos, Eventos con avisos, Reportes, Ajustes y extra de cierre) |
| Pruebas | Automáticas hechas; faltan las manuales en dispositivos |
| Entrega y publicación | App publicada en GitHub Pages; release v1.0 creada |

## Funciones planeadas

- **Tareas:** crear, editar, completar y eliminar, con fechas, prioridad y notas, y un calendario mensual.
- **Eventos:** inicio, fin, lugar y notas, varios avisos antes y opción de marcarlos como importantes.
- **Hábitos:** plantillas, días de la semana, registro, rachas y aviso opcional.
- **Reportes mensuales:** general, de tareas, de eventos y de hábitos, con un mensaje según el rendimiento.
- **Inicio:** resumen del día con tareas, eventos, hábitos pendientes y rachas en peligro.
- **Perfil y privacidad:** pantalla de bienvenida, ajustes y borrado de todos los datos.
- **Multiplataforma:** instalable en Android, iOS y escritorio, y con funcionamiento sin conexión.
- **Extra de cierre:** mascota animada que reacciona a tu día en Inicio, Tareas, Eventos y reportes, con una cola por día de racha, y pétalos que caen de fondo.

## Tecnologías

HTML, CSS y JavaScript, con los datos guardados en el navegador (`localStorage`). Se convierte en PWA con un manifest y un service worker, y se publica en GitHub Pages.

## Cómo probarla

```
python3 -m http.server 8080      # y abrir http://localhost:8080
npm test                          # 30 pruebas de las reglas de negocio (Node)
npm run test:ui                   # recorrido de la interfaz (Playwright y Chrome; con el servidor encendido)
```

Necesita servirse por http (no funciona abriendo el archivo directamente). Se publica en GitHub Pages.

## Documentación

- [Project Charter](docs/Project-Charter.md)
- [Análisis de requerimientos](docs/Analisis-Requerimientos.md)
- [Diseño: pantallas, componentes y datos](docs/Diseno.md) (hoja de estilos en [`docs/diseno/vindex.css`](docs/diseno/vindex.css))
- [Plan y resultados de pruebas](docs/Plan-de-Pruebas.md)
- [Términos de uso y aviso de privacidad](docs/Terminos-y-Privacidad.md)
- [Bitácora del proyecto](BITACORA.md)

## Autor

Luis Gerardo Bañuelos Hurtado
