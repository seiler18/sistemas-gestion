import { guias } from '../data/guias.js'
import { norma } from '../data/normas.js'
import { site } from '../data/site.js'
import { fechaLarga, transiciones } from '../data/transicion.js'
import { renderPlazos } from '../componentes/plazos.js'
import { cabezaDeHoja } from '../nucleo/armazon.js'
import { absoluta, datosMigas } from '../nucleo/documento.js'
import { enlace, icono } from '../nucleo/html.js'
import { autoria } from '../nucleo/persona.js'
import { cierre, hoja, siguientes } from './hoja.js'

/* Las guías de transición: /guias/iso-9001-2026/ */

function fechas(x) {
  const datos = [
    [x.publicada, `Se publica ${x.nueva}`],
    [x.chile, `Se adopta en Chile como <span class="junto">NCh-${x.nueva}</span>`],
    [x.soloNueva, 'Desde aquí, certificarse por primera vez solo es posible con la edición 2026'],
    [x.fin, 'Último día de los certificados con la edición 2015'],
  ]
  return `<ol class="fechas">${datos.map(([f, t], i) => `<li data-anim="subir" style="--orden:${i}"><time datetime="${f}">${fechaLarga(f)}</time><p>${t}</p></li>`).join('')}</ol>`
}

const cambios = g => `
  <section class="hoja-seccion hoja-seccion--tono" aria-labelledby="cambios"><div class="ancho">
    <h2 id="cambios">Qué cambia y qué revisar</h2>
    <div class="cambios" role="table" aria-label="Cambios por cláusula">
      <div class="cambios-cabeza" role="row"><span role="columnheader">Cláusula</span><span role="columnheader">Qué cambia</span><span role="columnheader">Qué revisar en su sistema</span></div>
      ${g.cambios.map(([c, que, revisar]) => `<div role="row" data-anim="subir"><b role="rowheader">${c}</b><p role="cell">${que}</p><p role="cell" class="revisar">${icono('search')}<span>${revisar}</span></p></div>`).join('')}
    </div>
    ${g.igual ? `<p class="nota nota--centro">${g.igual}</p>` : ''}
  </div></section>`

const pasos = g => `
  <section class="hoja-seccion" aria-labelledby="pasos"><div class="ancho">
    <h2 id="pasos">Por dónde empezar</h2>
    <ol class="pasos">${g.pasos.map(([t, p], i) => `<li data-anim="subir" style="--orden:${i % 3}"><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
  </div></section>`

const fuentes = g => `
  <div class="ancho fuentes">
    <h2>Fuentes</h2>
    <ul>${g.fuentes.map(([t, u]) => `<li>${enlace(t, u)}</li>`).join('')}</ul>
    <p>Resumen propio, actualizado el ${fechaLarga(g.actualizada)}. Orienta, y no reemplaza a la norma ni a lo que indique su organismo certificador.</p>
  </div>`

export const paginasDeGuia = guias.map(g => {
  const x = transiciones[g.norma]
  const n = norma(g.norma)
  const ruta = `/guias/${g.slug}/`
  const otra = guias.find(o => o !== g)
  return {
    ruta,
    titulo: g.seo,
    descripcion: g.descripcion,
    tipo: 'article',
    modificado: g.actualizada,
    datos: [
      {
        '@type': 'TechArticle',
        headline: g.titulo,
        description: g.descripcion,
        url: absoluta(site, ruta),
        image: absoluta(site, site.imagen.src),
        inLanguage: 'es-CL',
        about: x.nueva,
        datePublished: g.actualizada,
        dateModified: g.actualizada,
        author: autoria,
        citation: g.fuentes.map(([, u]) => u),
      },
      datosMigas(site, [['Inicio', '/'], [x.nueva, ruta]]),
    ],
    cuerpo: () =>
      hoja(
        `${cabezaDeHoja(site, {
          pasos: [{ nombre: 'Recursos', href: `${site.base}#recursos` }, { nombre: x.nueva }],
          titulo: g.titulo,
          clase: 'texto-cabeza guia-cabeza',
          dentro: renderPlazos([g.norma]),
        })}
        <section class="hoja-seccion" aria-labelledby="fechas"><div class="ancho">
          <h2 id="fechas">Las fechas</h2>
          ${fechas(x)}
          <p class="nota nota--centro">El cambio se puede hacer en una auditoría de seguimiento, en la de recertificación o en una especial. La auditoría y el certificado nuevo tienen que estar listos antes de la última fecha.</p>
        </div></section>
        ${cambios(g)}${pasos(g)}${fuentes(g)}
        ${cierre({ titulo: '¿Cuánto le falta a su sistema?', motivo: 'Pasar a la edición 2026' })}
        ${siguientes([[`${n.nombre}: qué pide y qué documentos`, `normas/${n.slug}/`, n.icono], [`Guía ${transiciones[otra.norma].nueva}`, `guias/${otra.slug}/`, 'book-open'], ['Mapa de correspondencia', 'correspondencia/', 'table']])}`,
        'recursos',
      ),
  }
})
