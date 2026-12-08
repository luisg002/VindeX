# Diseño de VindeX (borrador v0.1)

Fecha: 8 de diciembre de 2026 · Autor: Luis Gerardo Bañuelos Hurtado

## 1. Origen
Los bocetos de baja fidelidad se hicieron en Excalidraw (11 pantallas). El diseño final los pasa a la paleta del kitsune (morado, lila y rosa) y se mantiene en un lienzo de diseño en Claude. Todos los colores, tamaños y estilos salen de una hoja de estilos (`vindex.css`) con la paleta en variables, para poder cambiarla en un solo lugar.

## 2. Mapa de pantallas (21)
| Grupo | Pantallas |
| --- | --- |
| Inicio | Bienvenida, Inicio, Menú, Mascota |
| Tareas y eventos | Tareas, Nueva tarea, Eventos, Nuevo evento |
| Hábitos | Hábitos de hoy, Escoger o crear hábito, Nuevo hábito |
| Reportes | Índice de reportes, General, Tareas, Eventos, Hábitos |
| Configuración | Info, Ajustes, Borrar mis datos (confirmación) |

## 3. Componentes
Botones (principal, secundario, peligro), campos de texto y de notas, chips, selector de días, interruptor, casilla, tarjetas, insignias (importante, vencida, a vencer, hecho), calendario mensual, barra de avance, gráfica de pastel, diálogo de confirmación, aviso, menú lateral y la mascota en sus estados.

## 4. Decisiones de diseño
- Rojo y ámbar se agregan a la paleta solo para marcar lo vencido y lo por vencer; el morado y el rosa por sí solos no se distinguen por claridad.
- Cada estado lleva texto además de color (accesibilidad).
- Las pantallas de formulario no llevan mascota para no tapar los botones.
- Los datos de ejemplo (Luis, Hana, presentación del 26 de dic) son de relleno.

## 5. Pendiente
- Confirmar con el profesor el alcance extra frente al análisis v0.3 (calendario, ubicación, prioridad, notas rápidas, hábitos por días de la semana con plantillas, cuatro reportes, foto de perfil).
- Elegir un solo estilo de dibujo del zorro y revisar los términos de la herramienta de imágenes antes de subir los cuadros al repositorio.
- Pasar la paleta final a `vindex.css` en el código.
