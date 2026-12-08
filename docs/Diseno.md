# Diseño de VindeX

Versión 1.0 · 8 de diciembre de 2026 · Autor: Luis Gerardo Bañuelos Hurtado

Este documento recoge el diseño de la aplicación: pantallas, componentes, datos y estructura de código. Parte de los requerimientos de [Analisis-Requerimientos.md](Analisis-Requerimientos.md) (versión 1.0).

## 1. Proceso de diseño

1. Bocetos de baja fidelidad (Excalidraw) de 11 pantallas, hechos por el autor.
2. Diseño final en un lienzo de pantallas, con una hoja de estilos compartida que sirve de plantilla de componentes. Se completaron las pantallas que faltaban (formularios, reportes, Información, Ajustes y confirmación de borrado) y se mejoraron los puntos descritos en la sección 6.
3. La hoja de estilos quedó en [`docs/diseno/vindex.css`](diseno/vindex.css) para reutilizarla al programar.

## 2. Pantallas

Tamaño base: 390 × 844 px (celular). El diseño para pantallas grandes se resuelve en la implementación con la misma hoja de estilos.

| Grupo | Pantalla | Qué muestra | Requerimientos |
| --- | --- | --- | --- |
| Inicio | Bienvenida | Nombre, cumpleaños opcional, casilla de términos y botón Empezar. | RF-07 |
| Inicio | Inicio | Saludo, evento importante, racha en peligro y "Lo que sigue". | RF-05 |
| Inicio | Menú | Inicio, Tareas, Eventos, Hábitos, Reportes, Ajustes, Info y Borrar mis datos. | todos |
| Tareas y eventos | Tareas | Calendario, vencidas, por vencer, notas rápidas y pastel. | RF-01 |
| Tareas y eventos | Nueva tarea | Título, inicio, fecha límite, prioridad y notas. | RF-01 |
| Tareas y eventos | Eventos | Calendario y lista con insignias. | RF-02 |
| Tareas y eventos | Nuevo evento | Título, inicio, fin, importante, avisos, lugar y notas. | RF-02, RF-03 |
| Hábitos | Hábitos de hoy | Avance del día, marcar hábitos y rachas. | RF-04 |
| Hábitos | Escoger o crear hábito | Cuatro plantillas y "Crea un hábito". | RF-04 |
| Hábitos | Nuevo hábito | Nombre, días, hora, minutos, inicio, fin, aviso y notas. | RF-04 |
| Reportes | Reportes | Selector de mes y acceso a los cuatro reportes. | RF-06 |
| Reportes | General, Tareas, Eventos y Hábitos | Cifras del mes, pastel, listas, porcentaje con mensaje y barras. | RF-06 |
| Configuración | Info | Descripción, privacidad, términos y créditos. | RF-09 |
| Configuración | Ajustes | Perfil, avisos, adornos, instalar y borrar datos. | RF-08 |
| Configuración | Borrar mis datos | Diálogo de confirmación. | RF-08 |

Más una hoja de componentes con todas las plantillas.

### Navegación

- El menú lateral se abre con el botón de tres rayas de las pantallas principales (Inicio, Tareas, Eventos, Hábitos, Reportes y Ajustes).
- Las pantallas de formulario, los reportes individuales y Info tienen botón de regreso.
- La primera vez que se abre la app se muestra Bienvenida; después, siempre Inicio.

## 3. Sistema visual

**Colores** (variables en `:root`, se cambian en un solo lugar):

| Variable | Valor | Uso |
| --- | --- | --- |
| `--ink` | `#4A2C7A` | Texto, botones principales, elementos activos |
| `--ink-soft` | `#6B4BA3` | Texto secundario |
| `--lila-50` a `--lila-300` | `#F7F0FF` a `#CBB5F0` | Fondos, bordes y tarjetas |
| `--rosa-100`, `--rosa-200`, `--rosa-400` | `#FFE3EF`, `#FFD3E4`, `#FF9FC2` | Destacados, evento importante y detalles |
| `--crema` | `#FFFAFD` | Fondo de tarjetas y botones |
| `--late`, `--late-bg`, `--late-text` | `#B0235F`, `#FFE3EF`, `#8A1B4B` | Vencido |
| `--soon-bg`, `--soon-line`, `--soon-text` | `#FFF1D6`, `#E0A93B`, `#7A4B00` | Por vencer y racha en peligro |

**Tipografía:** Nunito (400, 700 y 800). Títulos 22 px, subtítulos 18 px, texto 14 a 16 px, etiquetas 13 px.

**Forma:** esquinas redondeadas (14 px en botones y campos, 20 px en tarjetas), bordes de 2 px y fondo en degradado lila a rosa.

**Accesibilidad:**

- Ningún estado se comunica solo con color: siempre hay una insignia o un texto.
- Los botones solo con ícono tienen etiqueta accesible (`aria-label`).
- Los botones principales miden al menos 44 px; los selectores pequeños (días, chips, casillas) se ampliarán con área táctil al programar.
- Los interruptores usan `role="switch"` y el diálogo de borrado `role="alertdialog"`.

## 4. Componentes

| Componente | Clases |
| --- | --- |
| Botones | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-danger-solid`, `.btn-sm`, `.btn-block`, `.fab` |
| Campos | `.field`, `.input`, `.input-error`, `.err`, `.select`, `.textarea` |
| Selección | `.chip`, `.day`, `.switch`, `.check` |
| Estados | `.badge-imp`, `.badge-late`, `.badge-soon`, `.badge-ok`, `.item-late`, `.bar` |
| Contenedores | `.screen`, `.topbar`, `.card`, `.card-pink`, `.card-soft`, `.item` |
| Calendario | `.cal` con `.w`, `.d`, `.today`, `.sel`, `.has`, `.late`, `.out` |
| Superposiciones | `.overlay`, `.dialog`, `.toast`, `.drawer`, `.navitem` |

## 5. Estructura técnica propuesta

```
index.html          Una sola página; el contenido se pinta según la ruta (#/tareas, #/ajustes...)
css/vindex.css      Plantillas de diseño (copia de docs/diseno/vindex.css)
css/app.css         Ajustes de la app: tamaño flexible, diálogos fijos, accesibilidad
js/app.js           Arranque, rutas, menú, diálogos y avisos
js/store.js         Lectura y escritura en localStorage
js/models.js        Reglas de negocio puras (estados de tareas, calendario, validaciones)
js/util.js          Fechas y texto
js/ui/*.js          Una pantalla por archivo (más js/ui/comun.js con las piezas repetidas)
manifest.json       PWA
sw.js               Service worker (uso sin conexión)
tests/              Pruebas de las reglas de negocio (node --test)
```

**Almacenamiento (`localStorage`):** una clave `vindex` con un objeto JSON.

```json
{
  "version": 1,
  "perfil": { "nombre": "", "cumple": "03-14", "terminos": "2026-12-08", "ajustes": { "avisos": true, "adornos": true } },
  "tareas": [ { "id": "", "titulo": "", "inicio": "", "limite": "", "prioridad": "media", "notas": "", "hecha": false } ],
  "eventos": [ { "id": "", "titulo": "", "inicio": "", "fin": "", "lugar": "", "notas": "", "importante": false, "avisos": ["1d", "1h"] } ],
  "habitos": [ { "id": "", "nombre": "", "dias": [1, 2, 3, 4, 5], "hora": "20:00", "minutos": 20, "inicio": "", "fin": "", "aviso": true, "notas": "", "cumplidos": ["2026-12-08"] } ],
  "notas": ""
}
```

Los reportes no se guardan: se calculan con estos datos.

## 6. Decisiones y mejoras sobre los bocetos

| Cambio | Motivo |
| --- | --- |
| "Login" pasa a Bienvenida | No hay cuentas ni servidor (fuera del alcance del charter). |
| "Borrar cuenta" pasa a "Borrar mis datos", con confirmación | No hay cuentas; la acción no se puede deshacer. |
| Se agregan rojo y ámbar para vencido y por vencer | Con solo morado y rosa los estados no se distinguían. |
| Todo estado lleva texto además de color | Accesibilidad. |
| Se agregan botones de regreso en los formularios | Los bocetos no tenían forma de volver. |
| Mensajes de ánimo en el reporte de hábitos | Cumple RN-07. |
| Plantillas de hábitos | Empezar más rápido (HU-24). |
| Las fechas y horas se muestran como campos de texto en los bocetos | En la implementación se usan los selectores de fecha y hora del navegador. |
| La foto de perfil queda fuera de la versión 1.0 | Se usa un ícono; no aporta a los objetivos y exige manejar imágenes. |

Los datos de ejemplo de las pantallas (nombres, fechas y hábitos) son de relleno.

## 7. Pendiente

- Confirmar con el profesor el alcance ampliado (ver decisiones del análisis).
- Versión de escritorio de las pantallas principales.
- Pruebas de usabilidad con 2 o 3 personas antes de la implementación.
