import { quien } from '../data/quien.js'
import { site } from '../data/site.js'
import { boton, seccion } from '../nucleo/html.js'

const FOTO = `${site.base}assets/img/jesus-seiler`

export const renderQuien = () =>
  seccion({
    id: 'quien',
    nombre: 'Quién soy',
    rotulo: quien.rotulo,
    titulo: quien.titulo,
    contenido: `
    <div class="quien">
      <figure class="detalle plano" data-anim="escala">
        <div class="detalle-foto">
          <img src="${FOTO}-560.webp" srcset="${FOTO}-280.webp 280w, ${FOTO}-560.webp 560w" sizes="260px" width="560" height="560" alt="Jesús Seiler" loading="lazy" decoding="async">
        </div>
        <figcaption>${quien.pie.map(partes => `<span>${partes.map(p => `<b>${p}</b>`).join(' ')}</span>`).join('')}</figcaption>
      </figure>
      <div class="quien-texto" data-anim="subir" style="--orden:1">
        ${quien.parrafos.map(p => `<p>${p}</p>`).join('')}
        <h3>${quien.tituloCursos}</h3>
        <ul class="cursos">${quien.cursos
          .map(c => `<li><strong>${c.normas}</strong><span>${c.tema}</span><small>${c.horas} h · ${c.fecha}</small></li>`)
          .join('')}</ul>
        <div class="acciones">${boton({ ...quien.enlace, tipo: 'linea' })}</div>
      </div>
    </div>`,
  })
