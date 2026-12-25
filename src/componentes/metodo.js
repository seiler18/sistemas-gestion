import { metodo } from '../data/metodo.js'
import { icono, seccion } from '../nucleo/html.js'
import { dibujo } from './dibujos.js'

const fase = (f, i) => `
  <li class="puerta fase" data-anim="subir" style="--orden:${i}">
    <div class="puerta-dibujo plano">${dibujo(f.dibujo)}</div>
    <div class="puerta-texto">
      <h3>${f.titulo}</h3>
      <p>${f.texto}</p>
    </div>
  </li>`

export const renderMetodo = () =>
  seccion({
    id: 'metodo',
    nombre: 'Cómo trabajo',
    menu: 'servicios',
    rotulo: metodo.rotulo,
    titulo: metodo.titulo,
    contenido: `
    <ol class="fases">${metodo.fases.map(fase).join('')}</ol>
    <ul class="limites" data-anim="subir" style="--orden:4">${metodo.limites.map(l => `<li>${icono(l.icono)}<p>${l.texto}</p></li>`).join('')}</ul>`,
  })
