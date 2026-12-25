/* ============================================================
   LA PLANTA — un cimiento de 45 bloques y seis torres

   Cada bloque es un tema del mapa de correspondencia; cada torre, una norma, y
   su altura es la cantidad de temas que trata. Se calcula al construir; el
   navegador solo cambia `data-estado` y el CSS lo mueve.

   `data-normas`, `data-integra` y `data-tema` son también el dato: de ahí lo
   lee cliente/integrador.js, para no mandar el catálogo dos veces.
   ============================================================ */

import { filas } from '../data/catalogo.js'
import { escapar } from '../nucleo/html.js'
import { caras, isometrica, poli, r } from '../nucleo/trazo.js'
import { NORMAS, TODAS, calcular } from './calculo.js'

const U = 44
const P = isometrica(U, 198, 198)
const FILAS = 5
const COLUMNAS = filas.length / FILAS
const ATRAS = -1.45 // la franja de las torres queda detrás de los bloques: no tapa ninguno
const TORRE = { ancho: 1.12, fondo: 0.95, paso: 1.49 }

const prisma = caja => caras(P, ...caja).map((d, i) => `<path class="cara cara-${i}" d="${d}"/>`).join('')

function bloque(f, k, estado) {
  const x = Math.floor(k / FILAS)
  const y = k % FILAS
  // El orden de llegada sigue la distancia a la esquina de atrás.
  return (
    `<g class="bloque" data-tema="${escapar(f.tema)}" data-normas="${Object.keys(f.normas).join(' ')}" data-integra="${f.integra}" data-estado="${estado}" style="--d:${x + y}">` +
    `<g>${prisma([x + 0.07, y + 0.07, 0, 0.86, 0.86, 0.15])}</g></g>`
  )
}

function torre(n, i, puesta) {
  const x = 0.17 + i * TORRE.paso
  const y = ATRAS + 0.2
  const { ancho: a, fondo: b } = TORRE
  const alto = r(filas.filter(f => n.id in f.normas).length / 9.6)
  // La torre se hunde en el suelo: se recorta por el borde delantero de su base.
  const [i1, i2, i3] = [P(x, y + b), P(x + a, y + b), P(x + a, y)]
  const suelo = `M${r(i1[0])} ${r(i1[1])}L${r(i2[0])} ${r(i2[1])}L${r(i3[0])} ${r(i3[1])}V-20H${r(i1[0])}Z`
  const [tx, ty] = P(x + a * 0.76, y + b, 0.3)
  return `
    <path class="zapata" d="${poli([P(x, y), P(x + a, y), P(x + a, y + b), P(x, y + b)])}"/>
    <clipPath id="suelo-${i}"><path d="${suelo}"/></clipPath>
    <g clip-path="url(#suelo-${i})"><g class="torre${puesta ? '' : ' fuera'}" data-torre="${n.id}" style="--i:${i};--alto:${r(alto * U)}px">
      ${prisma([x, y, 0, a, b, alto])}
      <text transform="matrix(0 -1 .866 .5 ${r(tx)} ${r(ty)})">${n.id}</text>
    </g></g>`
}

/** `estados`, si el color de los bloques no sale de las normas elegidas. */
export function renderPlanta(elegidas = TODAS, estados = calcular(filas, elegidas).estados) {
  const base = caras(P, -0.12, ATRAS, -0.5, COLUMNAS + 0.24, FILAS - ATRAS + 0.12, 0.42)
  // De atrás hacia delante: lo de delante tapa.
  const orden = filas.map((_, k) => k).sort((a, b) => Math.floor(a / FILAS) + (a % FILAS) - Math.floor(b / FILAS) - (b % FILAS))
  return `
  <svg class="planta-svg" viewBox="0 0 600 532" aria-hidden="true">
    ${base.map((d, i) => `<path class="losa losa-${i}" d="${d}"/>`).join('')}
    ${NORMAS.map((n, i) => torre(n, i, elegidas.includes(n.id))).join('')}
    ${orden.map(k => bloque(filas[k], k, estados[k])).join('')}
  </svg>`
}
