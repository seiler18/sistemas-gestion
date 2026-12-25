import { filas } from '../data/catalogo.js'
import { site } from '../data/site.js'
import { NORMAS, TODAS, calcular } from '../integrador/calculo.js'
import { elegirNormas, renderCuenta, renderResumen } from '../componentes/integrador.js'
import { cabezaDeHoja } from '../nucleo/armazon.js'
import { absoluta, datosMigas } from '../nucleo/documento.js'
import { escapar, icono } from '../nucleo/html.js'
import { autoria } from '../nucleo/persona.js'
import { cierre, hoja, siguientes } from './hoja.js'

/* ============================================================
   MAPA DE CORRESPONDENCIA — /correspondencia/

   La tabla completa va en el HTML. cliente/integrador.js la filtra según las
   normas elegidas, que también llegan en la dirección: ?n=9001,27001
   ============================================================ */

const CAPITULOS = { 4: 'Contexto', 5: 'Liderazgo', 6: 'Planificación', 7: 'Apoyo', 8: 'Operación', 9: 'Evaluación', 10: 'Mejora' }
const COMO = { si: 'Una vez', parcial: 'Con secciones', no: 'Por norma' }
const ESTADO = { si: 'vez', parcial: 'secciones', no: 'aparte' }

const fila = f => `
  <tr class="tema" data-tema="${escapar(f.tema)}" data-normas="${Object.keys(f.normas).join(' ')}" data-integra="${f.integra}" data-estado="${ESTADO[f.integra]}">
    <th scope="row">${f.tema}${f.nota ? `<small>${f.nota}</small>` : ''}</th>
    ${NORMAS.map(n => `<td data-norma="${n.id}"${f.normas[n.id] ? '' : ' class="nada"'}><span class="movil" aria-hidden="true">${n.id}</span>${f.normas[n.id] || '<span aria-label="No la trata">·</span>'}</td>`).join('')}
    <td class="como"><span>${COMO[f.integra]}</span></td>
  </tr>`

const capitulo = c => `
  <tbody data-capitulo="${c}">
    <tr class="capitulo"><th colspan="8" scope="colgroup">${c} · ${CAPITULOS[c]}</th></tr>
    ${filas.filter(f => f.cap === c).map(fila).join('')}
  </tbody>`

export const paginaCorrespondencia = {
  ruta: '/correspondencia/',
  titulo: 'Correspondencia entre ISO 9001, 14001, 45001, 27001 y más',
  descripcion: `Tabla de correspondencia entre ISO 9001, 14001, 45001, 27001, 22301 y 20000-1: en qué cláusula trata cada una los mismos ${filas.length} temas y qué se hace una sola vez.`,
  tipo: 'article',
  datos: [
    {
      '@type': 'Dataset',
      name: 'Correspondencia entre seis normas ISO de sistemas de gestión',
      description: 'Referencia de cláusulas por tema para ISO 9001, ISO 14001, ISO 45001, ISO/IEC 27001, ISO 22301 e ISO/IEC 20000-1, con indicación de qué puede documentarse una sola vez.',
      url: absoluta(site, '/correspondencia/'),
      license: 'https://creativecommons.org/licenses/by-sa/4.0/',
      isAccessibleForFree: true,
      inLanguage: 'es',
      creator: autoria,
      distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: 'https://raw.githubusercontent.com/seiler18/iso-toolkit/main/datos/catalogo_normas.json' },
    },
    datosMigas(site, [['Inicio', '/'], ['Correspondencia entre normas', '/correspondencia/']]),
  ],
  cuerpo: () =>
    hoja(
      `${cabezaDeHoja(site, {
        pasos: [{ nombre: 'Correspondencia' }],
        titulo: 'Qué comparten las seis normas',
        bajada: 'Elija las que le piden y vea qué se hace una sola vez.',
        clase: 'texto-cabeza mapa-cabeza',
      })}
      <div class="mapa" data-integrador data-direccion>
        <div class="mapa-barra">
          <div class="ancho">
            ${elegirNormas(TODAS)}
            ${renderResumen(TODAS)}
            ${renderCuenta(calcular(filas, TODAS).cuenta)}
          </div>
        </div>
        <div class="ancho">
          <p class="nota nota--centro">La numeración es la de ISO 9001:2015 y 14001:2015. En las ediciones 2026 se mueven las cláusulas 6 y 10: véalo en las guías de <a href="${site.base}guias/iso-9001-2026/">9001</a> y <a href="${site.base}guias/iso-14001-2026/">14001</a>.</p>
          <table class="mapa-tabla">
            <caption class="solo-lector">Cláusula en que cada norma trata cada tema</caption>
            <thead><tr><th scope="col">Tema</th>${NORMAS.map(n => `<th scope="col" data-norma="${n.id}">${n.id}</th>`).join('')}<th scope="col">Se hace</th></tr></thead>
            ${Object.keys(CAPITULOS).map(capitulo).join('')}
          </table>
          <p class="mapa-origen">${icono('github')}<span>Uso libre con licencia CC BY-SA 4.0: <a href="https://github.com/seiler18/iso-toolkit" target="_blank" rel="noopener noreferrer">descargar los datos</a>.</span></p>
        </div>
      </div>
      ${cierre({ titulo: '¿Ya tiene una y le piden otra?', motivo: 'Integrar otra norma' })}
      ${siguientes([['Cómo se arma la estructura documental', 'servicios/estructura-documental/', 'folder-tree'], ['Guía ISO 9001:2026', 'guias/iso-9001-2026/', 'book-open'], ['Guía ISO 14001:2026', 'guias/iso-14001-2026/', 'leaf']])}`,
      'recursos',
    ),
}
