import { servicios } from '../data/servicios.js'
import { icono, seccion } from '../nucleo/html.js'

/* ============================================================
   SERVICIOS — el principal, con su antes y después, y los otros cuatro

   El archivero sale ordenado en el HTML. Con JavaScript arranca revuelto y se
   ordena solo al llegar (cliente/archivero.js).
   ============================================================ */

/* Dónde cae cada archivo cuando está suelto: [x %, y %, giro]. */
const REVUELTO = [
  [-20, 34, -7],
  [14, -42, 5],
  [-17, 44, 4],
  [16, -34, -5],
  [-3, 6, 8],
]

const archivo = ([viejo, codigo, nombre, version], i) => {
  const [x, y, giro] = REVUELTO[i]
  return `<li class="archivo" style="--x:${x}%;--y:${y}%;--giro:${giro}deg;--i:${i}">
    <span class="archivo-antes" aria-hidden="true">${icono('file-text')}${viejo}</span>
    <span class="archivo-despues"><b>${codigo}</b>${nombre}<small>${version}</small></span>
  </li>`
}

export const renderArchivero = () => `
  <div class="archivero" data-archivero data-orden="despues">
    <div class="archivero-control" role="group" aria-label="Comparar">
      <button type="button" data-poner="antes" aria-pressed="false">Antes</button>
      <button type="button" data-poner="despues" aria-pressed="true">Después</button>
    </div>
    <ul>${servicios.principal.archivos.map(archivo).join('')}</ul>
  </div>`

const consultar = motivo => `<a class="ficha-enlace servicio-enlace" href="#contacto" data-motivo="${motivo}">Consultar${icono('arrow-right')}</a>`

const otro = (s, i) => `
  <li class="ficha servicio" data-anim="subir" style="--orden:${i + 1}">
    <p class="situacion">${icono(s.icono)}<span>${s.situacion}</span></p>
    <h3>${s.titulo}</h3>
    <p>${s.texto}</p>
    <p class="ficha-pie">${consultar(s.motivo)}</p>
  </li>`

export function renderServicios() {
  const p = servicios.principal
  const contenido = `
  <div class="servicios">
    <article class="servicio-principal plano milimetrado milimetrado--texto" data-anim="lateral">
      <div>
        <p class="situacion">${icono('folder-tree')}<span>${p.situacion}</span></p>
        <h3>${p.titulo}</h3>
        <p>${p.texto}</p>
      </div>
      ${renderArchivero()}
      <div class="acciones">
        <a class="btn btn--primario" href="${p.enlace.href}">${icono('folder-tree')}<span>${p.enlace.label}</span></a>
        <a class="btn btn--linea" href="#contacto" data-motivo="${p.motivo}">${icono('send')}<span>Consultar</span></a>
      </div>
    </article>
    <ul class="servicios-otros">${servicios.otros.map(otro).join('')}</ul>
  </div>`
  return seccion({ id: 'servicios', nombre: 'Servicios', rotulo: servicios.rotulo, titulo: servicios.titulo, bajada: servicios.bajada, contenido })
}
