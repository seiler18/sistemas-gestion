import { descargo } from '../data/legal.js'
import { site } from '../data/site.js'
import { marco } from '../nucleo/armazon.js'
import { boton, icono } from '../nucleo/html.js'

/** El marco de todas las páginas, con el descargo a la vista en el pie. */
export const hoja = (contenido, actual = '') => marco(site, contenido, { actual, extra: `<p class="pie-descargo">${descargo}</p>` })

/** La banda azul con que cierra una página: qué hacer ahora. */
export const cierre = ({ titulo, motivo }) => `
  <section class="cierre plano milimetrado milimetrado--texto" aria-labelledby="cierre-titulo">
    <div class="ancho">
      <h2 id="cierre-titulo" data-anim="subir">${titulo}</h2>
      <div class="acciones acciones--centro" data-anim="subir" style="--orden:1">
        ${boton({ ...site.accion, tipo: 'primario' })}
        ${boton({ label: 'Escribirme', href: `${site.base}${motivo ? `?motivo=${encodeURIComponent(motivo)}` : ''}#contacto`, icono: 'send', tipo: 'linea' })}
      </div>
    </div>
  </section>`

/** Enlaces a otras páginas del sitio, al final de una. */
export const siguientes = enlaces => `
  <nav class="ancho siguientes" aria-label="Seguir leyendo">
    <ul>${enlaces.map(([texto, href, i]) => `<li><a href="${site.base}${href}">${icono(i)}<span>${texto}</span>${icono('arrow-right')}</a></li>`).join('')}</ul>
  </nav>`
