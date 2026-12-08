import { barra } from './comun.js';
import { esc } from '../util.js';

const NOMBRES = { eventos: 'Eventos', habitos: 'Hábitos', reportes: 'Reportes' };

export function vista(ctx) {
  const nombre = NOMBRES[ctx.params[0]] || 'Sección';
  return {
    titulo: nombre,
    html: `${barra(nombre)}
      <section class="card vacio">
        <div class="h2" style="margin-bottom:6px">${esc(nombre)} llega en la siguiente etapa</div>
        <p class="body muted" style="margin:0">Esta parte de VindeX todavía se está construyendo.</p>
      </section>`
  };
}
