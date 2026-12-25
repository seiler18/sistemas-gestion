import { filas } from '../data/catalogo.js'
import { NORMAS, resumen } from '../integrador/calculo.js'

/* Las piezas que comparten la portada y la página del mapa. */

export const elegirNormas = elegidas => `
  <fieldset class="elegir">
    <legend class="solo-lector">Normas que le piden</legend>
    ${NORMAS.map(
      n =>
        `<label class="elegir-norma"><input type="checkbox" name="norma" value="${n.id}"${elegidas.includes(n.id) ? ' checked' : ''}><span><strong>${n.id}</strong><small>${n.nombre}</small></span></label>`,
    ).join('')}
  </fieldset>`

export const renderResumen = elegidas =>
  `<p class="integrador-resumen" data-resumen role="status">${resumen(filas, elegidas)
    .map(([t, fuerte]) => (fuerte ? `<strong>${t}</strong>` : t))
    .join('')}</p>`

const CUENTA = [
  ['vez', 'una sola vez'],
  ['secciones', 'una vez, con secciones'],
  ['aparte', 'por norma'],
]

export const renderCuenta = cuenta =>
  `<ul class="integrador-cuenta">${CUENTA.map(([id, texto]) => `<li class="muestra-${id}"><b data-cuenta="${id}">${cuenta[id]}</b> ${texto}</li>`).join('')}</ul>`
