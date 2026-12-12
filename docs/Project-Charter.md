# Project Charter - VindeX (Tareas, Eventos y Hábitos)

Versión 1.2 · 12 de diciembre de 2026

## 1. Información general

VindeX es una aplicación multiplataforma, desarrollada de forma individual en 3 semanas, que reúne tareas pendientes, eventos con recordatorio y registro de hábitos en un solo lugar.

| Campo | Detalle |
| --- | --- |
| Nombre del proyecto | VindeX |
| Tipo de aplicación | PWA (Progressive Web App) instalable en Android, iOS y escritorio |
| Autor y gerente del proyecto | Luis Gerardo Bañuelos Hurtado |
| Materia y profesor | Desarrollo de Software · Juan Carlos Rosales |
| Institución | Universidad Multitécnica Profesional de Manzanillo |
| Fecha de inicio | 5 de diciembre de 2026 |
| Fecha de presentación | 26 de diciembre de 2026 |
| Repositorio | [luisg002/VindeX](https://github.com/luisg002/VindeX) |
| Modelo de proceso | Ciclo de vida de software (análisis, diseño, implementación, pruebas, entrega) |

## 2. Justificación

### 2.1 Necesidad

Organizar la vida diaria exige llevar varias cosas a la vez: lo que hay que entregar, los compromisos con hora y las costumbres que se quieren mantener. Hoy eso suele repartirse en herramientas distintas: una libreta o app de notas para los pendientes, un calendario para las citas, alarmas sueltas para los recordatorios y, para los hábitos, casi siempre nada. Esa dispersión tiene consecuencias conocidas por cualquier estudiante:

- **Olvidos:** una entrega o una cita queda en un lugar que no se revisó ese día.
- **Falta de visión del día:** para saber qué toca hoy hay que abrir varias herramientas.
- **Hábitos sin seguimiento:** sin un registro y sin ver la constancia, es fácil abandonarlos.
- **Avisos insuficientes:** un único recordatorio se ignora o se pierde, y después ya no hay otro.

La necesidad es contar con **un solo lugar, sencillo y gratuito**, donde se vea lo que hay que hacer hoy, lo que viene y qué tan constante se ha sido.

### 2.2 Por qué se desarrolla VindeX

- **Resuelve un problema real y cotidiano.** Quien lo desarrolla lo usa y lo entiende, por lo que los requerimientos salen de una necesidad propia y no de un ejemplo inventado.
- **Reúne en una sola app lo que normalmente está separado:** tareas con fecha límite, eventos con varios avisos y hábitos con rachas, con un resumen diario y reportes mensuales.
- **No pide nada al usuario:** no necesita cuenta, instalación desde una tienda ni conexión permanente. Sus datos se quedan en su dispositivo, lo que además protege su privacidad.
- **Es un proyecto académico completo.** Permite aplicar de principio a fin el ciclo de vida del software (análisis, diseño, implementación, pruebas y entrega) sobre un producto real, con control de versiones en GitHub y documentación de cada fase.
- **Es alcanzable con los conocimientos y el tiempo disponibles.** HTML, CSS y JavaScript bastan para construirlo en 3 semanas, de forma individual y sin costo.

### 2.3 Por qué como aplicación web instalable (PWA)

| Decisión | Razón |
| --- | --- |
| PWA en lugar de app nativa | Una sola base de código funciona en Android, iOS y escritorio, y se instala desde el navegador sin tienda de aplicaciones. |
| Sin servidor ni cuentas | Reduce el costo a cero, simplifica el proyecto y mantiene los datos en el dispositivo del usuario. |
| Funcionamiento sin conexión | Una agenda debe poder consultarse en cualquier lugar, incluso sin internet. |
| Publicación en GitHub Pages | Es gratuita y permite compartir la app con una dirección web y mostrarla en la presentación. |

### 2.4 Propósito de la aplicación

Ayudar a una persona a **organizar su día y mantener su constancia** desde un solo lugar: que sepa qué tiene pendiente, que no se le pasen sus compromisos y que vea su avance en hábitos mes a mes. Los usuarios a quienes está dirigida son principalmente estudiantes y personas que gestionan por sí mismas su tiempo, sin necesidad de herramientas de trabajo en equipo.

**Problema que atiende:** la información de organización personal está dispersa y no hay una herramienta simple que combine tareas, eventos y hábitos con recordatorios.

## 3. Objetivos

**Objetivo general:** desarrollar y presentar, en 3 semanas, una aplicación multiplataforma (PWA) que permita gestionar tareas, eventos y hábitos con recordatorios, siguiendo las fases del ciclo de vida del software.

**Objetivos específicos:**

1. Documentar los requerimientos funcionales y no funcionales de la aplicación al final de la semana 1.
2. Diseñar la estructura de datos y las pantallas antes de iniciar la codificación (ver [Diseno.md](Diseno.md)).
3. Implementar los módulos de tareas, eventos con avisos y hábitos con rachas y reportes mensuales, guardando los datos en el dispositivo.
4. Permitir la instalación de la app en al menos un celular y una computadora, y que funcione sin conexión.
5. Probar cada módulo con casos de prueba documentados y corregir los errores encontrados.
6. Publicar la aplicación en GitHub Pages y entregar un README, la documentación y una demostración en vivo.

## 4. Alcance

El proyecto cubre una aplicación de uso personal, sin cuentas de usuario ni servidor, con los datos guardados en el propio dispositivo.

**Incluido en el alcance:**

- Módulo de tareas: crear, editar, completar y eliminar, con fecha de inicio, fecha límite, prioridad y notas, y un calendario mensual.
- Módulo de eventos: crear eventos con inicio, fin, lugar y notas, marcarlos como importantes y recibir varios avisos antes del evento.
- Módulo de hábitos: plantillas, días de la semana, hora, registro, cálculo de rachas y aviso opcional.
- Reportes mensuales: general, de tareas, de eventos y de hábitos (con un mensaje según el rendimiento).
- Pantalla de Bienvenida (nombre, cumpleaños opcional y aceptación de términos), Ajustes, Información y borrado de todos los datos.
- Pantalla de inicio con el resumen del día.
- Un extra de cierre opcional: una mascota animada (kitsune) y pétalos de fondo.
- Instalación como app (PWA) y funcionamiento sin conexión.
- Publicación en GitHub Pages y documentación del ciclo de vida.

**Fuera del alcance:**

- Cuentas de usuario, inicio de sesión y sincronización entre dispositivos.
- Base de datos en servidor y copias de seguridad en la nube.
- Publicación en tiendas de aplicaciones (Google Play, App Store).
- Alarmas garantizadas con la app completamente cerrada en todos los dispositivos.
- Compartir tareas o eventos con otras personas.

## 5. Requerimientos de alto nivel y entregables

El detalle está en [Analisis-Requerimientos.md](Analisis-Requerimientos.md); aquí se resumen.

| ID | Tipo | Requerimiento |
| --- | --- | --- |
| RF-01 | Funcional | El usuario puede crear, editar, completar y eliminar tareas con fechas, prioridad y notas, y verlas en un calendario. |
| RF-02 | Funcional | El usuario puede programar eventos con inicio, fin, lugar y notas, y marcarlos como importantes. |
| RF-03 | Funcional | La app avisa varias veces antes de cada evento y destaca las tareas que vencen. |
| RF-04 | Funcional | El usuario puede registrar hábitos en los días que elija, con plantillas, y ver su racha. |
| RF-05 | Funcional | La pantalla de inicio resume tareas del día, eventos próximos y hábitos pendientes. |
| RF-06 | Funcional | El usuario consulta reportes mensuales (general, tareas, eventos y hábitos), el de hábitos con un mensaje según su rendimiento (prioridad baja). |
| RF-07 | Funcional | Pantalla de Bienvenida con nombre, cumpleaños opcional y aceptación de términos. |
| RF-08 | Funcional | Ajustes del perfil y de los avisos, e instalación de la app y borrado de todos los datos. |
| RF-09 | Funcional | Pantalla de información con términos, privacidad y créditos. |
| RF-10 | Funcional | Extra de cierre opcional: mascota animada y pétalos de fondo (prioridad más baja). |
| RNF-01 | No funcional | La app funciona en Android, iOS y navegadores de escritorio. |
| RNF-02 | No funcional | La app se puede instalar y usar sin conexión. |
| RNF-03 | No funcional | La interfaz es sencilla y se adapta a pantallas de celular y de computadora. |
| RNF-04 | No funcional | Los datos se conservan en el dispositivo al cerrar la app. |
| RNF-05 | No funcional | Accesibilidad: ningún estado se comunica solo con color y los controles tienen nombre accesible. |
| RNF-06 | No funcional | Los colores y tamaños salen de variables de estilo. |

**Entregables**

| Entregable | Fase del ciclo de vida |
| --- | --- |
| Project Charter (este documento) | Inicio |
| Documento de análisis de requerimientos | Análisis |
| Diseño de datos, pantallas y componentes ([Diseno.md](Diseno.md)) | Diseño |
| Términos de uso y aviso de privacidad ([Terminos-y-Privacidad.md](Terminos-y-Privacidad.md)) | Diseño |
| Código fuente en GitHub | Implementación |
| Plan y resultados de pruebas ([Plan-de-Pruebas.md](Plan-de-Pruebas.md)) | Pruebas |
| App publicada en GitHub Pages, README y presentación | Entrega |

## 6. Cronograma e hitos

El proyecto recorre las cinco fases del ciclo de vida del software en 3 semanas y cierra con la presentación, estimada para el 26 de diciembre de 2026.

| Fase | Inicio | Fin | Estado |
| --- | --- | --- | --- |
| Análisis | 5 de diciembre | 8 de diciembre | Completo |
| Diseño | 8 de diciembre | 11 de diciembre | Completo (8 de diciembre) |
| Implementación | 11 de diciembre | 19 de diciembre | Completa (8 de diciembre) |
| Pruebas | 19 de diciembre | 22 de diciembre | Automáticas completas; manuales en dispositivos pendientes |
| Entrega y publicación | 22 de diciembre | 25 de diciembre | App publicada en GitHub Pages |
| Presentación (hito) | 26 de diciembre | | Pendiente |

Las fechas son estimadas y se ajustan cuando el profesor confirme el día de la presentación.

## 7. Interesados y roles

Al ser un proyecto individual, la misma persona cubre varios roles durante el desarrollo.

| Interesado | Rol en el proyecto | Interés principal |
| --- | --- | --- |
| Luis Gerardo Bañuelos Hurtado | Gerente de proyecto, analista, diseñador, programador y tester | Terminar la app a tiempo y aprobar la materia |
| Juan Carlos Rosales | Patrocinador y evaluador | Que se apliquen correctamente las fases del ciclo de vida |
| Compañeros de clase | Audiencia de la presentación | Ver una demostración clara y funcional |
| Usuarios de prueba (amigos o familiares) | Probadores de la app | Que la app sea fácil de usar |

## 8. Supuestos y restricciones

**Supuestos:**

- Se dispone de una computadora con navegador moderno, un celular para pruebas y acceso a internet.
- Ya existe una cuenta de GitHub con un repositorio para el proyecto.
- Se cuenta con conocimientos básicos de HTML, CSS, JavaScript, Python y SQL, y se aprenderá lo necesario durante el desarrollo.
- El profesor aprueba una aplicación web instalable (PWA) como app multiplataforma.

**Restricciones:**

- **Tiempo:** 3 semanas hasta la presentación.
- **Personal:** una sola persona realiza todo el trabajo.
- **Costo:** sin presupuesto; solo herramientas gratuitas.
- **Tecnología:** los datos se guardan en el dispositivo, sin servidor propio.
- **Metodología:** el trabajo debe seguir y documentar las fases del ciclo de vida del software.

## 9. Riesgos y plan de mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
| --- | --- | --- | --- |
| Falta de experiencia técnica retrasa el desarrollo | Alta | Alto | Construir primero el módulo de tareas, aprender con ejemplos pequeños y pedir ayuda a tiempo |
| El alcance crece más de lo previsto (creció de 6 a 10 requerimientos funcionales durante el diseño) | Alta | Alto | Priorizar tareas, hábitos, eventos y recordatorios, en ese orden; los reportes de eventos y general, y el extra de cierre, son lo primero que se recorta si falta tiempo (ver RF-06 y RF-10) |
| Los recordatorios no suenan con la app cerrada en algunos dispositivos | Alta | Medio | Mostrar el resumen al abrir la app y usar notificaciones del navegador como mejora |
| Pérdida de código o de avances | Baja | Alto | Hacer commits pequeños y frecuentes en GitHub |
| Errores descubiertos tarde en las pruebas | Media | Medio | Probar cada módulo al terminarlo y reservar la semana 3 para correcciones |
| Poco tiempo para ensayar la presentación | Media | Medio | Reservar los últimos días para ensayar la demostración y tener una versión de respaldo |

## 10. Recursos, tecnologías y presupuesto

El proyecto no requiere inversión: todas las herramientas son gratuitas, por lo que el presupuesto es de $0 MXN.

| Recurso | Uso |
| --- | --- |
| HTML, CSS y JavaScript | Interfaz y lógica de la aplicación |
| localStorage del navegador | Almacenamiento de tareas, eventos y hábitos en el dispositivo |
| Manifest y service worker | Conversión a PWA e instalación sin conexión |
| Visual Studio Code | Editor de código |
| Git y GitHub | Control de versiones y repositorio |
| GitHub Pages | Publicación gratuita de la app |
| Celular y computadora propios | Pruebas en distintos dispositivos |
| Claude | Asistente para aprender y resolver dudas durante el desarrollo |

Tiempo estimado: 3 semanas de trabajo individual.

## 11. Criterios de éxito y aprobación

El proyecto se considera exitoso si, en la fecha de presentación, cumple lo siguiente:

- Los tres módulos (tareas, eventos y hábitos) funcionan de principio a fin en una demostración en vivo.
- La app se instala y abre en al menos un celular y una computadora.
- Los datos permanecen guardados después de cerrar y volver a abrir la app.
- Cada fase del ciclo de vida tiene su documento entregado.
- El repositorio de GitHub tiene un historial de commits y un README claro.

**Aprobación**

| Rol | Nombre | Firma | Fecha |
| --- | --- | --- | --- |
| Gerente del proyecto | Luis Gerardo Bañuelos Hurtado | | |
| Patrocinador | Juan Carlos Rosales | | |
