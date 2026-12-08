# Plan y resultados de pruebas - VindeX

Versión 1.0 · 8 de diciembre de 2026

## 1. Objetivo y alcance

Comprobar que cada requerimiento de [Analisis-Requerimientos.md](Analisis-Requerimientos.md) cumple sus criterios de aceptación. Este documento describe cómo se prueba, qué se ha probado y qué falta.

## 2. Niveles de prueba

| Nivel | Qué prueba | Cómo se ejecuta | Resultado actual |
| --- | --- | --- | --- |
| Reglas de negocio | Funciones puras de `js/models.js` y `js/util.js`: estados de tareas, rachas, avisos, cumplimiento, validaciones | `npm test` (Node, sin instalar nada) | 30 pruebas, todas correctas |
| Interfaz | Recorrido completo en Chrome con fecha fija (8 de diciembre de 2026, 09:00): formularios, validaciones, persistencia, calendario, avisos, reportes, borrado de datos, menú, accesibilidad básica y uso sin conexión | `python3 tests/ui/recorrido.py` (necesita Playwright y Chrome) | 67 comprobaciones, todas correctas |
| En dispositivos reales | Instalación, notificaciones y uso en celular | Manual | **Pendiente** |

El recorrido de interfaz fija la fecha del navegador para que los resultados no dependan del día en que se ejecute. Cada comprobación imprime OK o FALLA y el programa termina con error si alguna falla.

## 3. Trazabilidad: requerimiento, caso y resultado

| Requerimiento | Casos probados | Dónde | Resultado |
| --- | --- | --- | --- |
| RF-01 Tareas | Crear, título obligatorio, vencidas (RN-01), por vencer (RN-14), orden, completar, editar, eliminar con confirmación, filtro por día, calendario con marcas, notas rápidas, persistencia, escape de texto, validación de fechas (RN-13) | `models.test.mjs`, `RF-01-1` a `RF-01-9`, `RN-13-1` | Correcto |
| RF-02 Eventos | Crear, título y fecha de inicio obligatorios (RN-05), fin no anterior al inicio (RN-13), pasados y próximos, importantes destacados | `models.test.mjs`, `RF-02-1` a `RF-02-3`, `RN-05-1`, `RN-13-2` | Correcto |
| RF-03 Avisos | Avisos predeterminados e importantes (RN-08), solo los elegidos, un aviso no se repite, no avisa de eventos ya empezados, avisos de hábitos, ajuste de avisos apagado | `models.test.mjs`, `RF-03-1` a `RF-03-3`, `RN-08-1`, `RN-08-2` | Correcto dentro de la app. **Con la app cerrada: pendiente** |
| RF-04 Hábitos | Racha por días programados (RN-03), hoy sin cumplir no rompe la racha, días que no tocan no la rompen, racha en peligro (RN-12), plantillas, validaciones, marcar y desmarcar | `models.test.mjs`, `RF-04-1` a `RF-04-9` | Correcto |
| RF-05 Inicio | Felicitación de cumpleaños, tareas de hoy y vencidas, eventos de hoy y de los próximos 2 días, rachas en peligro | `RF-05-1` a `RF-05-3` | Correcto |
| RF-06 Reportes | Cumplimiento mensual (RN-06), mensaje por rango (RN-07), mejor racha, reportes de tareas y eventos por mes, mes sin datos, límite del selector de mes | `models.test.mjs`, `RF-06-1` a `RF-06-7` | Correcto |
| RF-07 Bienvenida | Botón desactivado sin nombre o sin casilla, cumpleaños inválido, guardado de perfil, no vuelve a aparecer, rutas privadas protegidas | `RF-07-1` a `RF-07-8` | Correcto |
| RF-08 Ajustes | Cambiar nombre y adornos, confirmar o cancelar el borrado, borrar todo (RN-10) | `RF-08-1` a `RF-08-4` | Correcto. **Instalar desde Ajustes: pendiente en dispositivo** |
| RF-09 Información | Pantalla y términos | Revisión manual | Correcto |
| RF-10 Extra de cierre | Estados de la mascota según el día, colas por racha (mínimo 1, máximo 9), saludo al tocarla y lluvia de pétalos, nombre opcional, interruptor en Ajustes y la app igual de funcional con la mascota apagada | `models.test.mjs`, `RF-10-1` a `RF-10-10` | Correcto. Fluidez de la animación en celular: pendiente |
| RNF-01 Multiplataforma | Android, iOS y escritorio | Manual | **Pendiente** |
| RNF-02 Sin conexión | Abrir la app sin internet después de la primera visita | `RNF-02-1` | Correcto en Chrome de escritorio. **Pendiente en celular** |
| RNF-03 Adaptable | Sin desbordamiento horizontal en 390 px | `RNF-03-1` | Correcto en celular. **Escritorio: pendiente** |
| RNF-04 Persistencia | Los datos siguen después de recargar | `RF-01-7` | Correcto |
| RNF-05 Accesibilidad | Todos los botones tienen nombre accesible | `RNF-05-1` | Correcto. Falta revisar contraste y tamaño táctil de selectores pequeños |
| RNF-06 Variables de estilo | Revisión del CSS | Manual | Correcto |

## 4. Pruebas manuales pendientes

| ID | Prueba | Cómo | Estado |
| --- | --- | --- | --- |
| M-01 | Instalar la app en un celular Android | Abrir la URL publicada en Chrome y usar "Instalar" | Pendiente |
| M-02 | Instalar la app en iPhone | Safari, "Compartir" y "Agregar a pantalla de inicio" | Pendiente |
| M-03 | Instalar la app en computadora | Chrome o Edge, ícono de instalar en la barra | Pendiente |
| M-04 | Notificaciones con la app abierta | Crear un evento para dentro de 1 hora y permitir notificaciones | Pendiente |
| M-05 | Notificaciones con la app cerrada | Igual, y cerrar la app (no está garantizado; ver análisis, sección 8) | Pendiente |
| M-06 | Uso sin conexión en celular | Abrir una vez con internet, activar modo avión y abrir de nuevo | Pendiente |
| M-07 | Pantalla grande | Revisar todas las pantallas en 1280 px de ancho | Pendiente |
| M-08 | Prueba con 2 o 3 personas | Pedirles crear una tarea, un evento y un hábito sin ayuda | Pendiente |
| M-09 | Auditoría de Lighthouse (PWA y accesibilidad) | DevTools de Chrome | Pendiente |

## 5. Defectos encontrados y corregidos

| Fecha | Defecto | Corrección |
| --- | --- | --- |
| 8 dic 2026 | El botón "Instalar" en Ajustes seguía visible aunque tenía el atributo `hidden`, porque el estilo del botón lo anulaba | Regla `[hidden]{display:none!important}` en `css/app.css` |
| 8 dic 2026 | La fecha límite de una tarea nueva podía quedar antes del inicio por defecto (hoy) | Es una regla (RN-13): el formulario muestra el error y no guarda |

## 6. Limitaciones conocidas

- La tipografía (Nunito) se descarga de Google Fonts la primera vez; sin conexión y sin haberla descargado, se usa la fuente del sistema. Se pasará a tipografía propia dentro del proyecto.
- Los avisos solo se revisan mientras la app está abierta. Con la app cerrada dependen del dispositivo.
- Los datos viven en el navegador: se pierden si el usuario borra los datos del sitio.
