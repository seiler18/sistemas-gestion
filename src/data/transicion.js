/* ============================================================
   TRANSICIONES 2026 — fechas

   Fuente primaria: los documentos obligatorios de Global Accreditation
   Cooperation (Global ACI), TECH-3-TR, del 4 de septiembre de 2026. Si cambian,
   se cambian aquí: la línea de tiempo, la guía y las tarjetas salen de esto.
   ============================================================ */

export const transiciones = {
  9001: {
    norma: 'ISO 9001',
    anterior: 'ISO 9001:2015',
    nueva: 'ISO 9001:2026',
    publicada: '2026-09-16',
    chile: '2026-09-25',
    soloNueva: '2028-03-31', // desde aquí, certificaciones nuevas solo con la 2026
    fin: '2029-09-30', // último día de los certificados con la 2015
    guia: 'guias/iso-9001-2026/',
  },
  14001: {
    norma: 'ISO 14001',
    anterior: 'ISO 14001:2015',
    nueva: 'ISO 14001:2026',
    publicada: '2026-04-15',
    chile: '2026-04-24',
    soloNueva: '2027-10-31',
    fin: '2029-04-30',
    guia: 'guias/iso-14001-2026/',
  },
}

const LARGA = new Intl.DateTimeFormat('es-CL', { dateStyle: 'long', timeZone: 'UTC' })
const CORTA = new Intl.DateTimeFormat('es-CL', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const aFecha = iso => new Date(`${iso}T12:00Z`)

export const fechaLarga = iso => LARGA.format(aFecha(iso))
export const fechaCorta = iso => CORTA.format(aFecha(iso)).replace('.', '')

/** «2 años y 9 meses» entre dos fechas AAAA-MM-DD. */
export function falta(desde, hasta) {
  const [a, b] = [aFecha(desde), aFecha(hasta)]
  let meses = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth()
  if (b.getUTCDate() < a.getUTCDate()) meses--
  if (meses < 1) return ''
  const [anios, resto] = [Math.floor(meses / 12), meses % 12]
  const n = (x, uno, varios) => (x ? `${x} ${x === 1 ? uno : varios}` : '')
  return [n(anios, 'año', 'años'), n(resto, 'mes', 'meses')].filter(Boolean).join(' y ')
}
