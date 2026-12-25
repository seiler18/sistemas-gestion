/* Corrige «hoy» y «quedan…»: el HTML trae los del día en que se construyó. */

import { falta } from '../data/transicion.js'
import { hoyEnChile } from '../nucleo/hoy.js'

export function initPlazos() {
  const hoy = hoyEnChile()
  for (const raiz of document.querySelectorAll('[data-plazos]')) {
    const [a, b] = [raiz.dataset.desde, raiz.dataset.hastaRegla].map(Date.parse)
    raiz.style.setProperty('--hoy', `${Math.min(100, ((Date.parse(hoy) - a) / (b - a)) * 100).toFixed(2)}%`)
    for (const n of raiz.querySelectorAll('[data-hasta]')) n.textContent = hoy > n.dataset.hasta ? 'Plazo vencido' : `Quedan ${falta(hoy, n.dataset.hasta) || 'días'}`
  }
}
