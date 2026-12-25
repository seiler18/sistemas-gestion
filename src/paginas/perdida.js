import { dibujo } from '../componentes/dibujos.js'
import { site } from '../data/site.js'
import { boton, titular } from '../nucleo/html.js'
import { hoja } from './hoja.js'

export const pagina404 = {
  ruta: '/404.html',
  titulo: 'Página no encontrada | Sistemas de gestión ISO',
  descripcion: 'Esta dirección no existe en el sitio de sistemas de gestión.',
  indexar: false,
  cuerpo: () =>
    hoja(`
    <div class="lamina plano"><div class="ancho perdida">
      ${dibujo('croquis')}
      ${titular('Esta página no existe', { etiqueta: 'h1' })}
      <div class="acciones acciones--centro">${boton({ label: 'Ir al inicio', href: site.base, icono: 'house' })}${boton({ label: 'Ver las normas', href: `${site.base}#normas`, icono: 'shield-check', tipo: 'linea' })}</div>
    </div></div>`),
}
