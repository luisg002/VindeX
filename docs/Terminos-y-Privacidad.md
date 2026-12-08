# Términos de uso y aviso de privacidad - VindeX

Versión 1.0 · 8 de diciembre de 2026

VindeX es un proyecto académico de la Universidad Multitécnica Profesional de Manzanillo, hecho por Luis Gerardo Bañuelos Hurtado. Este documento no es asesoría legal. Es una explicación sencilla de qué hace la app con tu información.

## 1. En pocas palabras

- VindeX no tiene cuentas, contraseñas ni servidor. Todo lo que escribes se queda en tu propio dispositivo.
- No pedimos datos importantes ni sensibles: ni correo, ni teléfono, ni ubicación, ni datos de pago.
- Nadie recibe tu información. No hay anuncios ni estadísticas de uso.
- Puedes borrar todo cuando quieras.

## 2. Qué datos guarda la app

| Dato | Para qué se usa | ¿Es obligatorio? |
| --- | --- | --- |
| Tu nombre (o como quieras que te llamemos) | Para que la app te hable por tu nombre, por ejemplo "Hola, Luis". | Sí |
| Tu cumpleaños (día y mes; el año no hace falta) | Para felicitarte ese día. | No |
| Un nombre opcional para el detalle extra de la app | Para personalizar ese detalle. | No |
| Tus tareas, eventos (con su lugar, si lo escribes), hábitos, notas rápidas y los días en que cumpliste cada hábito | Para que la app funcione: listas, calendario, avisos, rachas y reportes mensuales. | Lo que tú decidas crear |
| Tus ajustes (por ejemplo, si quieres avisos o los adornos de fondo) | Para recordar tus preferencias. | No |

Lo que escribas en los títulos, notas y descripciones lo decides tú. Te recomendamos no guardar ahí contraseñas, números de tarjeta ni información delicada.

## 3. Dónde se guardan y por cuánto tiempo

- Los datos se guardan **en el navegador de tu dispositivo** (almacenamiento local). No se envían a ningún servidor.
- Se conservan **hasta que tú los borres**: puedes eliminar tareas, eventos y hábitos uno por uno, o borrar todos tus datos desde Ajustes.
- También se pierden si borras los datos del navegador, desinstalas la app o cambias de dispositivo. VindeX no tiene respaldo ni sincronización, así que no hay forma de recuperarlos.
- Quien use tu mismo dispositivo y navegador puede ver tus datos. Si compartes el equipo, ten eso en cuenta.

## 4. Lo que la app no hace

- No crea cuentas ni te pide iniciar sesión.
- No usa tu cámara, micrófono, ubicación del dispositivo ni contactos. El "lugar" de un evento es solo un texto que tú escribes.
- No comparte, vende ni envía tus datos a terceros.
- No usa cookies de publicidad ni herramientas de análisis.

## 5. Notificaciones

La app puede pedirte permiso para mostrar avisos de tus eventos. Es opcional. Si no lo das, los avisos se ven dentro de la app, en la pantalla de Inicio. Puedes quitar el permiso cuando quieras desde la configuración de tu navegador o dispositivo.

Los avisos no están garantizados cuando la app está completamente cerrada, porque depende de cómo funcione tu dispositivo.

## 6. Dónde se publica la app

VindeX se publica en GitHub Pages. Como en cualquier sitio web, GitHub, que es quien lo aloja, puede registrar datos técnicos de las visitas, como la dirección IP. Eso lo maneja GitHub bajo su propia política de privacidad; VindeX no recibe esa información.

## 7. Uso de la app

- VindeX es de uso personal y gratuito.
- Se ofrece tal como está, sin garantías. El autor no se hace responsable por avisos que no lleguen, por datos perdidos ni por decisiones tomadas con base en la app.
- Es un proyecto escolar y puede tener errores.

## 8. Cambios a este documento

Si cambian los datos que usa la app, este documento se actualizará y la fecha de versión cambiará. La versión vigente es la que está en este repositorio.

## 9. Contacto

Luis Gerardo Bañuelos Hurtado · [github.com/luisg002/VindeX](https://github.com/luisg002/VindeX)

---

## Texto corto para la pantalla de Bienvenida

> Tus datos se quedan en tu dispositivo. VindeX no pide correo ni contraseña, y no envía nada a ningún servidor. Usamos tu nombre para hablarte, tu cumpleaños (si lo agregas) para felicitarte y, si lo agregas, el nombre opcional del detalle extra de la app. Puedes borrarlo todo cuando quieras desde Ajustes ("Borrar mis datos").
>
> [ ] Acepto los términos de uso y el aviso de privacidad. *(el texto "términos de uso" abre este documento completo)*

## Notas para la implementación

- La pantalla de Bienvenida lleva: nombre, cumpleaños (opcional), un campo opcional extra, casilla de aceptación y botón Empezar. El botón se activa solo si la casilla está marcada y hay nombre.
- Ajustes incluye "Borrar mis datos" con un diálogo de confirmación que avisa que no se puede deshacer. Sin ella, la promesa de la sección 3 no se cumple.
- El cumpleaños se guarda como día y mes. La felicitación aparece en Inicio ese día, con tono natural, sin un aviso llamativo.
