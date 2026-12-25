import { estructura as e } from '../data/estructura.js'
import { site } from '../data/site.js'
import { elegirNormas } from '../componentes/integrador.js'
import { renderArchivero } from '../componentes/servicios.js'
import { TODAS } from '../integrador/calculo.js'
import { migas } from '../nucleo/armazon.js'
import { absoluta, datosMigas } from '../nucleo/documento.js'
import { boton, icono, titular } from '../nucleo/html.js'
import { autoria } from '../nucleo/persona.js'
import { cierre, hoja, siguientes } from './hoja.js'

/* El árbol se filtra solo con CSS: `.arbol:has(input[value='9001']:not(:checked))`. */
const carpeta = ([nombre, guarda, norma, dentro]) => `
  <li${norma ? ` data-norma="${norma}"` : ''}><div class="carpeta${norma || dentro ? '' : ' carpeta--gris'}">${icono(dentro ? 'folder-tree' : 'folder')}<b>${nombre}</b><small>${guarda}</small></div>${dentro ? `<ul>${dentro.map(carpeta).join('')}</ul>` : ''}</li>`

const ruta = `/${e.slug}/`

export const paginaEstructura = {
  ruta,
  titulo: e.seo,
  descripcion: e.descripcion,
  datos: [
    {
      '@type': 'Service',
      name: 'Estructura documental para sistemas de gestión ISO',
      serviceType: 'Gestión documental',
      description: e.descripcion,
      url: absoluta(site, ruta),
      areaServed: { '@type': 'Country', name: 'Chile' },
      provider: autoria,
    },
    datosMigas(site, [['Inicio', '/'], ['Estructura documental', ruta]]),
  ],
  cuerpo: () =>
    hoja(
      `<header class="lamina norma-cabeza estructura-cabeza plano">
        <div class="ancho norma-cabeza-inner">
          <div class="norma-mensaje">
            ${migas([{ nombre: 'Inicio', href: site.base }, { nombre: 'Servicios', href: `${site.base}#servicios` }, { nombre: 'Estructura documental' }])}
            ${titular(e.titulo, { etiqueta: 'h1' })}
            <p class="bajada">${e.bajada}</p>
            <div class="acciones">${boton({ ...site.accion, tipo: 'primario' })}${boton({ label: 'Ver las carpetas', href: '#carpetas', icono: 'folder-tree', tipo: 'linea' })}</div>
          </div>
          ${renderArchivero()}
        </div>
      </header>
      <section class="hoja-seccion" aria-labelledby="carpetas"><div class="ancho">
        <h2 id="carpetas">${e.arbolTitulo}</h2>
        <p class="bajada bajada--centro">${e.arbolBajada}</p>
        <div class="arbol">
          ${elegirNormas(TODAS)}
          <ul class="carpetas" data-anim="subir">${e.arbol.map(carpeta).join('')}</ul>
        </div>
      </div></section>
      <section class="hoja-seccion hoja-seccion--tono" aria-labelledby="incluye"><div class="ancho">
        <h2 id="incluye">${e.incluyeTitulo}</h2>
        <ul class="especificaciones">${e.incluye.map(([t, p], i) => `<li data-anim="subir" style="--orden:${i % 3}"><h3>${t}</h3><p>${p}</p></li>`).join('')}</ul>
      </div></section>
      <section class="hoja-seccion" aria-labelledby="plataformas"><div class="ancho">
        <h2 id="plataformas">${e.plataformasTitulo}</h2>
        <ul class="rejilla rejilla--fichas">${e.plataformas.map((p, i) => `<li data-anim="subir" style="--orden:${i}"><h3>${p.nombre}</h3><p>${p.texto}</p></li>`).join('')}</ul>
      </div></section>
      ${cierre({ titulo: '¿Cuánto tarda en encontrar un documento?', motivo: 'Ordenar la documentación' })}
      ${siguientes([['Mapa de correspondencia', 'correspondencia/', 'table'], ['ISO 9001, calidad', 'normas/iso-9001/', 'circle-check'], ['ISO/IEC 27001, información', 'normas/iso-27001/', 'lock']])}`,
      'servicios',
    ),
}
