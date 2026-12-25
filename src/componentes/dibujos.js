import { filas } from '../data/catalogo.js'
import { TODAS, calcular } from '../integrador/calculo.js'
import { caja, caras, dibujar, isometrica, poli, r, t } from '../nucleo/trazo.js'

/* Las cuatro fases son la misma obra en cuatro momentos: croquis, plano acotado,
   estructura y edificio en uso. Los otros dos acompañan a los recursos. */

const P = isometrica(20, 128, 46)
const OBRA = { x: 0.85, y: 0.75, a: 3.3, b: 2.5 }
const SUELO = 0.25

const suelo = (clase = '') => caja(P, 0, 0, 0, 5, 4, SUELO, clase)
const volumen = h => caras(P, OBRA.x, OBRA.y, SUELO, OBRA.a, OBRA.b, h)

/** Una línea de cota entre dos puntos del suelo, con sus topes. */
function cota([x1, y1], [x2, y2]) {
  const [a, b] = [P(x1, y1, 0), P(x2, y2, 0)]
  const tope = ([x, y]) => `M${x - 3} ${y + 3}l6-6`
  return t(`${poli([a, b], false)}${tope(a)}${tope(b)}`, 'vivo grueso')
}

function croquis() {
  const [x, y] = P(OBRA.x + OBRA.a / 2, OBRA.y + OBRA.b / 2, SUELO)
  return `${suelo()}<path class="eje" d="${volumen(2.4).join('')}"/>${t(`M${x} ${y}V${y - 26}M${x} ${y - 26}l15 5-15 6`, 'vivo grueso')}`
}

function acotado() {
  return (
    suelo() +
    volumen(2.4).map(d => t(d)).join('') +
    cota([0, 4.6], [5, 4.6]) +
    cota([5.6, 0], [5.6, 4]) +
    t(poli([P(0, 4, 0), P(0, 4.85, 0)], false) + poli([P(5, 4, 0), P(5, 4.85, 0)], false) + poli([P(5, 0, 0), P(5.85, 0, 0)], false) + poli([P(5, 4, 0), P(5.85, 4, 0)], false), 'fino')
  )
}

function estructura() {
  const { x, y, a, b } = OBRA
  const pilares = (z, h, clase) => [y, y + b - 0.3].flatMap(py => [x, x + a / 2 - 0.15, x + a - 0.3].map(px => caja(P, px, py, z, 0.3, 0.3, h, clase))).join('')
  return `${suelo()}<g style="--c:1">${pilares(SUELO, 1, 'vivo')}</g><g style="--c:3">${caja(P, x - 0.1, y - 0.1, SUELO + 1, a + 0.2, b + 0.2, 0.18)}</g><g style="--c:5">${pilares(SUELO + 1.18, 0.75, 'vivo')}</g>`
}

function edificio() {
  const { x, y, a, b } = OBRA
  const frente = (x0, x1, z0, z1) => poli([P(x0, y + b, z0), P(x1, y + b, z0), P(x1, y + b, z1), P(x0, y + b, z1)])
  const lado = (y0, y1, z0, z1) => poli([P(x + a, y0, z0), P(x + a, y1, z0), P(x + a, y1, z1), P(x + a, y0, z1)])
  const pisos = [0.6, 1.65]
  return (
    suelo() +
    volumen(2.4).map(d => t(d)).join('') +
    t(pisos.map(z => [0.3, 1.35, 2.4].filter(k => !(z < 1 && k === 1.35)).map(k => frente(x + k, x + k + 0.6, SUELO + z, SUELO + z + 0.55)).join('')).join('')) +
    t(pisos.map(z => [0.35, 1.45].map(k => lado(y + k, y + k + 0.7, SUELO + z, SUELO + z + 0.55)).join('')).join('')) +
    t(frente(x + 1.35, x + 1.95, SUELO, SUELO + 1.1), 'vivo grueso')
  )
}

/** Qué normas tratan cada tema: una fila por tema, un punto por norma. */
function cruce() {
  const filas = ['111111', '110101', '011010', '111111', '000111']
  const x = i => 50 + i * 32
  const y = k => 27 + k * 24
  return (
    t(Array.from({ length: 6 }, (_, i) => `M${x(i)} 14V138`).join(''), 'fino') +
    filas
      .map((f, k) => {
        const donde = [...f].flatMap((c, i) => (c === '1' ? [i] : []))
        return (
          `<g class="tema" style="--c:${k}">${t(`M${x(donde[0])} ${y(k)}H${x(donde.at(-1))}`, 'vivo grueso')}` +
          `${donde.map(i => `<circle class="hito" cx="${x(i)}" cy="${y(k)}" r="5"/>`).join('')}</g>`
        )
      })
      .join('')
  )
}

/** Un árbol de carpetas. */
function arbol() {
  const carpeta = (x, y, clase) => t(`M${x} ${y}h9l3 4h16v15h-28z`, clase)
  return (
    t('M54 40V124M54 62H84M54 93H84M54 124H84', 'fino') +
    carpeta(40, 20, 'vivo') +
    [52, 83, 114].map(y => carpeta(84, y, '')).join('') +
    t('M124 62H216M124 93H196M124 124H226M80 30H168', 'grueso')
  )
}

const DIBUJOS = { croquis, acotado, estructura, edificio, cruce, arbol }

export const dibujo = nombre => dibujar(nombre, DIBUJOS[nombre])

/* ----------------------- HUELLA DE UNA NORMA -----------------------
   Los 45 temas en una fila, en el mismo orden para las seis: las barras altas
   son los que trata esa norma, con los colores de la planta. */

const ESTADOS = calcular(filas, TODAS).estados
const [ANCHO, PASO, SALTO] = [5, 7.2, 3.4]

export function huella(id) {
  const trazos = { vez: '', secciones: '', aparte: '', fuera: '' }
  let x = 0
  filas.forEach((f, i) => {
    if (i) x += PASO + (f.cap === filas[i - 1].cap ? 0 : SALTO)
    const estado = id in f.normas ? ESTADOS[i] : 'fuera'
    trazos[estado] += `M${r(x)} ${estado === 'fuera' ? 19 : 0}h${ANCHO}V22h-${ANCHO}z`
  })
  return `<svg class="huella" viewBox="0 0 ${r(x + ANCHO)} 22" aria-hidden="true">${Object.entries(trazos).map(([e, d]) => `<path class="huella-${e}" d="${d}"/>`).join('')}</svg>`
}

export const temasDe = id => filas.filter(f => id in f.normas).length
