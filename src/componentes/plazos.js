import { falta, fechaLarga, transiciones } from '../data/transicion.js'
import { hoyEnChile } from '../nucleo/hoy.js'

/* ============================================================
   PLAZOS — hasta cuándo sirve un certificado de 2015

   La fecha de hoy se calcula al construir y se corrige en el navegador
   (cliente/plazos.js): el sitio puede pasar semanas sin publicarse.
   ============================================================ */

const DESDE = '2026-01-01'
const HASTA = '2030-01-01'
const [a, b] = [DESDE, HASTA].map(Date.parse)

/** Lugar de una fecha en la regla, en %. */
const lugar = iso => `${(((Date.parse(iso) - a) / (b - a)) * 100).toFixed(2)}%`

export function renderPlazos(ids = Object.keys(transiciones)) {
  const hoy = hoyEnChile()
  const barra = id => {
    const x = transiciones[id]
    return `
    <li class="plazo" style="--desde:${lugar(x.publicada)};--corte:${lugar(x.soloNueva)};--hasta:${lugar(x.fin)}">
      <p class="plazo-norma"><strong>${x.anterior}</strong><span data-hasta="${x.fin}">Quedan ${falta(hoy, x.fin)}</span></p>
      <div class="plazo-barra" aria-hidden="true"><i></i></div>
      <p class="plazo-fecha">Certificados válidos hasta el <strong>${fechaLarga(x.fin)}</strong></p>
    </li>`
  }
  return `
  <div class="plazos" data-plazos data-desde="${DESDE}" data-hasta-regla="${HASTA}" style="--hoy:${lugar(hoy)}" data-anim="aparecer">
    <ul>${ids.map(barra).join('')}</ul>
    <div class="plazos-regla" aria-hidden="true">${[2026, 2027, 2028, 2029].map(n => `<span>${n}</span>`).join('')}<b>hoy</b></div>
  </div>`
}
