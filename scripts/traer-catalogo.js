/* Trae del repo hermano iso-toolkit el mapa de correspondencia y la lista de
   documentos de cada norma, y los deja en src/data/catalogo.js.

     npm run catalogo

   El dato se corrige allá: así el sitio y el material publicado dicen lo mismo. */

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { correspondencia, normas } = JSON.parse(readFileSync(resolve(RAIZ, '../iso-toolkit/datos/catalogo_normas.json'), 'utf8'))

/* Notas que en el repo remiten a otra tabla, dichas para quien lee solo esta. */
const NOTAS = {
  'Planificación y control operacional': 'Es el núcleo de cada norma: aquí es donde se separan.',
}

const filas = correspondencia.filas.map(f => ({
  cap: f.grupo,
  tema: f.tema,
  integra: f.integra,
  normas: Object.fromEntries(Object.entries(f.normas).filter(([, v]) => v)),
  ...(NOTAS[f.tema] || f.nota ? { nota: NOTAS[f.tema] || f.nota } : {}),
}))
const documentos = Object.fromEntries(
  Object.entries(normas).map(([n, x]) => [n, x.info_documentada.map(d => [d.clausula, d.que, d.tipo, d.condicional || ''])]),
)
const lineas = xs => `[\n${xs.map(x => `  ${JSON.stringify(x)},`).join('\n')}\n]`

writeFileSync(
  resolve(RAIZ, 'src/data/catalogo.js'),
  `/* GENERADO por scripts/traer-catalogo.js desde iso-toolkit. No se edita aquí. */

/** Un tema por fila. integra: 'si' una vez · 'parcial' una vez con secciones por norma · 'no' aparte. */
export const filas = ${lineas(filas)}

/** [cláusula, qué se muestra, D documento | R registro, cuándo aplica] */
export const documentos = {
${Object.entries(documentos).map(([n, xs]) => `  '${n}': ${lineas(xs).replaceAll('\n', '\n  ')},`).join('\n')}
}
`,
)
console.log(`✓ ${filas.length} temas y ${Object.values(documentos).flat().length} documentos`)
