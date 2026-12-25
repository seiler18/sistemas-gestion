/* ============================================================
   INTEGRADOR — elegir normas

   En la portada mueve la planta; en /correspondencia/ filtra la tabla. Los dos
   traen los temas en el HTML (`data-normas`, `data-integra`): de ahí se leen.
   ============================================================ */

import { calcular, resumen } from '../integrador/calculo.js'
import { h } from '../nucleo/dom.js'

const FRASE = { vez: 'una sola vez', secciones: 'una vez, con secciones por norma', aparte: 'una vez por norma' }
const COMO = { vez: 'Una vez', secciones: 'Con secciones', aparte: 'Por norma', fuera: '' }
const quieto = matchMedia('(prefers-reduced-motion: reduce)')

export function initIntegrador() {
  for (const raiz of document.querySelectorAll('[data-integrador]')) preparar(raiz)
}

/** Lleva un número de donde está hasta `fin`. */
function contar(nodo, fin) {
  const inicio = Number(nodo.textContent)
  cancelAnimationFrame(nodo.pedido)
  if (quieto.matches || inicio === fin) return (nodo.textContent = fin)
  let t0 = null
  const paso = t => {
    t0 ??= t
    const p = Math.min(1, (t - t0) / 420)
    nodo.textContent = Math.round(inicio + (fin - inicio) * p)
    if (p < 1) nodo.pedido = requestAnimationFrame(paso)
  }
  nodo.pedido = requestAnimationFrame(paso)
}

function preparar(raiz) {
  const casillas = [...raiz.querySelectorAll('input[name="norma"]')]
  const nodos = [...raiz.querySelectorAll('[data-tema]')]
  const temas = nodos.map(n => ({ integra: n.dataset.integra, normas: Object.fromEntries(n.dataset.normas.split(' ').map(x => [x, true])) }))
  const frase = raiz.querySelector('[data-resumen]')
  const enDireccion = 'direccion' in raiz.dataset

  function pintar() {
    const elegidas = casillas.filter(c => c.checked).map(c => c.value)
    const { estados, cuenta } = calcular(temas, elegidas)
    nodos.forEach((n, i) => {
      n.dataset.estado = estados[i]
      const como = n.querySelector('.como span')
      if (!como) return
      como.textContent = COMO[estados[i]]
      n.hidden = estados[i] === 'fuera'
    })
    for (const t of raiz.querySelectorAll('[data-torre]')) t.classList.toggle('fuera', !elegidas.includes(t.dataset.torre))
    for (const c of raiz.querySelectorAll('[data-norma]')) c.hidden = !elegidas.includes(c.dataset.norma)
    for (const c of raiz.querySelectorAll('[data-capitulo]')) c.hidden = !c.querySelector('[data-tema]:not([hidden])')
    for (const b of raiz.querySelectorAll('[data-cuenta]')) contar(b, cuenta[b.dataset.cuenta])
    frase.replaceChildren(...resumen(temas, elegidas).map(([t, fuerte]) => (fuerte ? h('strong', {}, t) : t)))
    return elegidas
  }

  if (enDireccion) {
    const pedidas = (new URLSearchParams(location.search).get('n') || '').split(',').filter(n => casillas.some(c => c.value === n))
    if (pedidas.length) for (const c of casillas) c.checked = pedidas.includes(c.value)
  }
  // Al volver Atrás el navegador puede restaurar las casillas de antes.
  pintar()
  addEventListener('pageshow', pintar)

  raiz.addEventListener('change', e => {
    if (e.target.name !== 'norma') return
    const elegidas = pintar()
    if (enDireccion) history.replaceState(history.state, '', `${location.pathname}${elegidas.length === casillas.length ? '' : `?n=${elegidas}`}`)
  })

  const pie = raiz.querySelector('[data-tema-actual]')
  if (!pie) return
  let senalado = null
  const senalar = bloque => {
    if (bloque === senalado) return
    senalado?.classList.remove('senalado')
    senalado = bloque
    bloque?.classList.add('senalado')
    const como = bloque && FRASE[bloque.dataset.estado]
    pie.textContent = bloque ? `${bloque.dataset.tema}${como ? ` · ${como}` : ''}` : pie.dataset.vacio
  }
  const planta = raiz.querySelector('.planta-svg')
  for (const tipo of ['pointerover', 'click']) planta.addEventListener(tipo, e => senalar(e.target.closest('.bloque')))
  planta.addEventListener('pointerleave', e => e.pointerType === 'mouse' && senalar(null))
}
