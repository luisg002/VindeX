import { barra } from './comun.js';

const CHEV = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

export function vista(ctx) {
  return {
    titulo: 'Info',
    html: `${barra('Info', { atras: '/inicio' })}
      <section class="card card-pink" style="padding:16px"><div class="h2" style="margin-bottom:4px">VindeX</div>
        <p class="body" style="margin:0">Tu organizador personal: tareas, eventos y hábitos. Versión 1.1</p></section>
      <section class="card"><div class="label-up" style="margin-bottom:4px">Tus datos</div>
        <p class="body" style="margin:0">Todo se guarda solo en este dispositivo. No hay cuentas ni servidores y no se comparte nada.</p></section>
      <button type="button" class="item" data-ir="/terminos" style="width:100%;text-align:left;cursor:pointer;color:var(--ink);font-family:inherit">
        <span class="grow"><span class="t" style="display:block">Términos y privacidad</span><span class="m" style="display:block">Qué guardamos y para qué</span></span>${CHEV}</button>
      <p class="small" style="text-align:center;margin:4px 0 0">Hecho por Luis Gerardo Bañuelos Hurtado<br>Universidad Multitécnica Profesional de Manzanillo<br>Proyecto de Desarrollo de Software</p>`
  };
}

export function vistaTerminos(ctx) {
  const volver = ctx.estado.perfil.terminos ? '/info' : '/bienvenida';
  return {
    titulo: 'Términos y privacidad',
    html: `${barra('Términos', { atras: volver })}
      <article class="legal body">
        <p class="muted small">Resumen del documento oficial del repositorio (<code>docs/Terminos-y-Privacidad.md</code>). No es asesoría legal.</p>
        <h2 class="h2">En pocas palabras</h2>
        <ul><li>VindeX no tiene cuentas, contraseñas ni servidor. Lo que escribes se queda en tu dispositivo.</li>
          <li>No pedimos datos sensibles: ni correo, ni teléfono, ni ubicación, ni datos de pago.</li>
          <li>Nadie recibe tu información. No hay anuncios ni estadísticas.</li>
          <li>Puedes borrar todo cuando quieras desde Ajustes.</li></ul>
        <h2 class="h2">Qué datos guarda</h2>
        <ul><li>Tu nombre, para hablarte por tu nombre.</li>
          <li>Tu cumpleaños (día y mes, opcional), para felicitarte ese día.</li>
          <li>Tus tareas, eventos, hábitos y notas, y tus ajustes.</li></ul>
        <p>Lo que escribas en títulos y notas lo decides tú. No guardes ahí contraseñas ni números de tarjeta.</p>
        <h2 class="h2">Dónde y por cuánto tiempo</h2>
        <p>En el navegador de tu dispositivo, hasta que los borres. Se pierden si borras los datos del navegador, desinstalas la app o cambias de dispositivo, y no hay respaldo. Quien use tu mismo dispositivo y navegador puede ver tus datos.</p>
        <h2 class="h2">Notificaciones</h2>
        <p>Son opcionales. No están garantizadas con la app completamente cerrada.</p>
        <h2 class="h2">Uso de la app</h2>
        <p>VindeX es gratuita, de uso personal y se ofrece tal como está. Es un proyecto escolar y puede tener errores. Se publica en GitHub Pages y usa Google Fonts para la tipografía; ambos pueden registrar datos técnicos de las visitas bajo su propia política.</p>
        <p class="small muted">Luis Gerardo Bañuelos Hurtado · github.com/luisg002/VindeX</p>
      </article>`
  };
}
