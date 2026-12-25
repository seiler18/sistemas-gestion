import { guiaDe } from '../data/guias.js'
import { filas, documentos } from '../data/catalogo.js'
import { lista } from '../data/normas.js'
import { site } from '../data/site.js'
import { transiciones } from '../data/transicion.js'
import { renderPlazos } from '../componentes/plazos.js'
import { TODAS, calcular, enComun } from '../integrador/calculo.js'
import { renderPlanta } from '../integrador/dibujo.js'
import { migas } from '../nucleo/armazon.js'
import { absoluta, datosMigas } from '../nucleo/documento.js'
import { boton, titular } from '../nucleo/html.js'
import { autoria } from '../nucleo/persona.js'
import { cierre, hoja, siguientes } from './hoja.js'

/* ============================================================
   UNA PÁGINA POR NORMA — /normas/iso-9001/

   Responde lo que alguien busca con el nombre de la norma: qué hay que
   demostrar, qué documentos piden y qué se aprovecha de lo que ya tiene.
   ============================================================ */

const TIPO = { D: 'Documento', R: 'Registro', 'D+R': 'Documento y registro' }
const TODO = calcular(filas, TODAS).estados

/** La planta con solo lo que trata esta norma: turquesa, lo que sirve también a otras. */
const plantaDe = id => renderPlanta([id], filas.map((f, k) => (id in f.normas ? TODO[k] : 'fuera')))

const cabeza = n => {
  const temas = filas.filter(f => n.id in f.normas)
  const compartidos = temas.filter(f => f.integra !== 'no').length
  return `
  <header class="lamina norma-cabeza plano">
    <div class="ancho norma-cabeza-inner">
      <div class="norma-mensaje">
        ${migas([{ nombre: 'Inicio', href: site.base }, { nombre: 'Normas', href: `${site.base}#normas` }, { nombre: n.nombre }])}
        ${titular(n.titulo, { etiqueta: 'h1' })}
        <p class="bajada">${n.bajada}</p>
        <div class="acciones">${boton({ ...site.accion, tipo: 'primario' })}${boton({ label: 'Qué documentos piden', href: '#documentos', icono: 'files', tipo: 'linea' })}</div>
      </div>
      <figure class="planta planta--norma">
        ${plantaDe(n.id)}
        <figcaption>De sus ${temas.length} temas, <strong>${compartidos}</strong> sirven también a otra norma</figcaption>
      </figure>
    </div>
  </header>`
}

const demostrar = n => `
  <section class="hoja-seccion" aria-labelledby="demostrar"><div class="ancho">
    <h2 id="demostrar">Qué tiene que demostrar</h2>
    <ul class="especificaciones">${n.demostrar.map(([t, p], i) => `<li data-anim="subir" style="--orden:${i % 3}"><h3>${t}</h3><p>${p}</p></li>`).join('')}</ul>
  </div></section>`

const piden = n => `
  <section class="hoja-seccion hoja-seccion--tono" aria-labelledby="documentos"><div class="ancho">
    <h2 id="documentos">Qué documentos le van a pedir</h2>
    <ul class="documentos">${documentos[n.id]
      .map(([clausula, que, tipo, cuando]) => `<li><b>${clausula}</b><p>${que}${cuando ? ` <small>${cuando[0].toUpperCase()}${cuando.slice(1)}</small>` : ''}</p><span class="tipo tipo--${tipo[0]}">${TIPO[tipo]}</span></li>`)
      .join('')}</ul>
    <p class="nota nota--centro">Resumen propio de lo que hay que mostrar${transiciones[n.id] ? ', con la numeración de la edición 2015' : ''}. El requisito completo está en la norma, que en Chile vende el INN.</p>
  </div></section>`

const tropiezos = n => `
  <section class="hoja-seccion" aria-labelledby="tropiezos"><div class="ancho">
    <h2 id="tropiezos">Dónde se suele tropezar</h2>
    <ul class="rejilla rejilla--fichas">${n.tropiezos.map((t, i) => `<li data-anim="subir" style="--orden:${i}"><p>${t}</p></li>`).join('')}</ul>
  </div></section>`

function comparte(n) {
  const total = filas.filter(f => n.id in f.normas).length
  const otras = lista.filter(o => o.id !== n.id).map(o => ({ ...o, n: enComun(filas, n.id, o.id) })).sort((a, b) => b.n - a.n)
  return `
  <section class="hoja-seccion hoja-seccion--tono" aria-labelledby="comparte"><div class="ancho">
    <h2 id="comparte">Si ya tiene otra norma</h2>
    <p class="bajada bajada--centro">De los ${total} temas de ${n.nombre}, cuántos ya tiene avanzados.</p>
    <ul class="comparte">${otras
      .map(
        (o, i) => `<li data-anim="subir" style="--orden:${i};--parte:${((o.n / total) * 100).toFixed(1)}%">
        <a href="${site.base}correspondencia/?n=${n.id},${o.id}">${o.nombre}<small>${o.tema}</small></a>
        <span class="comparte-barra" aria-hidden="true"><i></i></span><strong>${o.n}</strong></li>`,
      )
      .join('')}</ul>
  </div></section>`
}

function edicion(n) {
  const guia = guiaDe(n.id)
  if (guia)
    return `
  <section class="hoja-seccion" aria-labelledby="edicion"><div class="ancho edicion">
    <h2 id="edicion">La edición 2026 ya se publicó</h2>
    <div class="plano milimetrado milimetrado--texto edicion-plazo">${renderPlazos([n.id])}</div>
    <div class="acciones acciones--centro">${boton({ label: `Qué cambia en ${n.edicion}`, href: `${site.base}guias/${guia.slug}/`, icono: 'book-open' })}</div>
  </div></section>`
  return n.revision
    ? `
  <section class="hoja-seccion" aria-labelledby="edicion"><div class="ancho edicion">
    <h2 id="edicion">Qué edición está vigente</h2>
    <p class="nota nota--centro">${n.revision}</p>
  </div></section>`
    : ''
}

/** «Servicios de TI» a mitad de frase: solo baja la primera letra. */
const enFrase = tema => tema[0].toLowerCase() + tema.slice(1)

export const paginasDeNorma = lista.map(n => {
  const ruta = `/normas/${n.slug}/`
  return {
    ruta,
    titulo: n.seo,
    descripcion: n.descripcion,
    tipo: 'article',
    datos: [
      {
        '@type': 'TechArticle',
        headline: n.titulo,
        description: n.descripcion,
        url: absoluta(site, ruta),
        inLanguage: 'es-CL',
        about: n.edicion,
        author: autoria,
      },
      datosMigas(site, [['Inicio', '/'], [n.nombre, ruta]]),
    ],
    cuerpo: () => {
      const i = lista.indexOf(n)
      const [a, b] = [lista[(i + 1) % lista.length], lista[(i + 2) % lista.length]]
      return hoja(
        `${cabeza(n)}${demostrar(n)}${piden(n)}${tropiezos(n)}${comparte(n)}${edicion(n)}
        ${cierre({ titulo: `¿Le están pidiendo ${n.nombre}?`, motivo: 'Un diagnóstico de brechas' })}
        ${siguientes([['Mapa de correspondencia', 'correspondencia/', 'table'], [`${a.nombre}, ${enFrase(a.tema)}`, `normas/${a.slug}/`, a.icono], [`${b.nombre}, ${enFrase(b.tema)}`, `normas/${b.slug}/`, b.icono]])}`,
        'normas',
      )
    },
  }
})
