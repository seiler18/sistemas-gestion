/* ============================================================
   INTEGRADOR — qué comparten las normas elegidas

   Un tema que tratan dos o más de las normas elegidas se hace:
     vez        una sola vez
     secciones  una vez, con una sección o un criterio por norma
     aparte     una vez por cada norma
   Lo que trata una sola va aparte. Lo que no trata ninguna queda fuera.

   Funciones puras: las usan el HTML al construir, con los temas de
   src/data/catalogo.js, y el navegador, que los lee de lo ya dibujado
   (cliente/integrador.js). Un tema es { normas: { id: cláusula }, integra }.
   ============================================================ */

export const NORMAS = [
  { id: '9001', nombre: 'Calidad' },
  { id: '14001', nombre: 'Ambiente' },
  { id: '45001', nombre: 'Seguridad y salud' },
  { id: '27001', nombre: 'Información' },
  { id: '22301', nombre: 'Continuidad' },
  { id: '20000-1', nombre: 'Servicios de TI' },
]

export const TODAS = NORMAS.map(n => n.id)

const ESTADO = { si: 'vez', parcial: 'secciones', no: 'aparte' }

export function calcular(temas, elegidas) {
  const cuenta = { vez: 0, secciones: 0, aparte: 0 }
  let separado = 0
  const estados = temas.map(f => {
    const n = elegidas.filter(id => id in f.normas).length
    separado += n
    if (!n) return 'fuera'
    const estado = n === 1 ? 'aparte' : ESTADO[f.integra]
    cuenta[estado] += estado === 'aparte' ? n : 1
    return estado
  })
  return { estados, cuenta, separado, integrado: cuenta.vez + cuenta.secciones + cuenta.aparte }
}

const EN_LETRAS = ['', '', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis']

/**
 * La frase que resume la elección, en trozos: [texto, ¿destacado?].
 *
 * Dice «puntos» y no «temas»: los temas son 45, y cada uno cuenta tantas veces
 * como normas haya que atender por separado.
 */
export function resumen(temas, elegidas) {
  if (!elegidas.length) return [['Elija las normas que le piden.']]
  const { separado, integrado } = calcular(temas, elegidas)
  if (elegidas.length === 1) return [[`ISO ${elegidas[0]} sola: `], [`${separado} puntos por resolver`, true], ['. Sume otra y vea cuánto se aprovecha.']]
  return [[`${EN_LETRAS[elegidas.length]} normas por separado: `], [`${separado} puntos por resolver`, true], ['. Integradas: '], [`${integrado}`, true], ['.']]
}

/** Lo que dos normas resuelven juntas: temas de `a` que `b` también trata y se hacen una vez. */
export const enComun = (temas, a, b) => temas.filter(f => a in f.normas && b in f.normas && f.integra !== 'no').length
