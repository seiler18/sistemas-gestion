import { lista, normas } from '../data/normas.js'
import { transiciones } from '../data/transicion.js'
import { icono, seccion } from '../nucleo/html.js'
import { filas } from '../data/catalogo.js'
import { huella, temasDe } from './dibujos.js'

const ficha = (n, i) => `
  <li class="ficha norma" data-anim="subir" style="--orden:${i}">
    <p class="norma-tema">${icono(n.icono)}<span>${n.tema}</span>${transiciones[n.id] ? '<em class="etiqueta">Edición 2026</em>' : ''}</p>
    <h3><a class="ficha-enlace" href="normas/${n.slug}/">${n.nombre}</a></h3>
    <p>${n.corto}</p>
    <p class="norma-huella">${huella(n.id)}<span>Trata <b>${temasDe(n.id)}</b> de ${filas.length} temas</span></p>
  </li>`

export const renderNormas = () =>
  seccion({
    id: 'normas',
    nombre: 'Las seis normas',
    rotulo: normas.rotulo,
    titulo: normas.titulo,
    bajada: normas.bajada,
    contenido: `<ul class="normas">${lista.map(ficha).join('')}</ul>`,
  })
