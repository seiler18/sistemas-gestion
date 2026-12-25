import { recursos } from '../data/recursos.js'
import { boton, esExterno, icono, seccion } from '../nucleo/html.js'
import { dibujo } from './dibujos.js'
import { renderPlazos } from './plazos.js'

const recurso = (r, i) => {
  const fuera = esExterno(r.enlace.href)
  return `
  <li class="puerta recurso" data-anim="subir" style="--orden:${i + 2}">
    <div class="puerta-dibujo plano">${dibujo(r.dibujo)}</div>
    <div class="puerta-texto">
      <h3>${r.titulo}</h3>
      <p>${r.texto}</p>
      <a class="puerta-enlace" href="${r.enlace.href}"${fuera ? ' target="_blank" rel="noopener noreferrer"' : ''}>${r.enlace.label}${icono(fuera ? 'arrow-up-right' : 'arrow-right')}</a>
    </div>
  </li>`
}

export function renderRecursos() {
  const { plazos, items } = recursos
  return seccion({
    id: 'recursos',
    nombre: 'Recursos abiertos',
    rotulo: recursos.rotulo,
    titulo: recursos.titulo,
    contenido: `
    <div class="recursos">
      <article class="recurso-plazos plano milimetrado milimetrado--texto" data-anim="lateral">
        <div><h3>${plazos.titulo}</h3><p>${plazos.texto}</p></div>
        ${renderPlazos()}
        <div class="acciones">${plazos.enlaces.map(boton).join('')}</div>
      </article>
      <ul class="recursos-otros">${items.map(recurso).join('')}</ul>
    </div>`,
  })
}
