/* ============================================================
   LAS PÁGINAS DEL SITIO

   Una página nueva es un objeto más en esta lista: el complemento de Vite la
   escribe, la mete en el sitemap y le pone sus metadatos.
   ============================================================ */

import { renderContacto } from '../componentes/contacto.js'
import { renderMetodo } from '../componentes/metodo.js'
import { renderNormas } from '../componentes/normas.js'
import { renderPortada } from '../componentes/portada.js'
import { renderQuien } from '../componentes/quien.js'
import { renderRecursos } from '../componentes/recursos.js'
import { renderServicios } from '../componentes/servicios.js'
import { site } from '../data/site.js'
import { escenario } from '../nucleo/armazon.js'
import { autoria, persona } from '../nucleo/persona.js'
import { hoja } from './hoja.js'
import { paginaCorrespondencia } from './correspondencia.js'
import { paginaEstructura } from './estructura.js'
import { paginasDeGuia } from './guia.js'
import { paginasDeNorma } from './norma.js'
import { pagina404 } from './perdida.js'

export { site }

const inicio = {
  ruta: '/',
  titulo: 'Sistemas de gestión ISO en Puerto Montt y Chile | Jesús Seiler',
  descripcion:
    'Estructura documental, diagnóstico de brechas, integración de normas y preparación de auditorías ISO 9001, 14001, 45001, 27001, 22301 y 20000-1. Precio fijo.',
  datos: [
    { '@type': 'WebSite', '@id': `${site.url}#sitio`, name: site.nombre, url: site.url, inLanguage: 'es-CL', publisher: { '@id': autoria['@id'] } },
    persona(),
  ],
  cuerpo: () =>
    hoja(
      `${renderPortada()}${escenario([renderServicios(), renderMetodo(), renderNormas(), renderRecursos(), renderQuien(), renderContacto()])}`,
      'inicio',
    ),
}

export const paginas = [inicio, paginaEstructura, ...paginasDeNorma, paginaCorrespondencia, ...paginasDeGuia, pagina404]
