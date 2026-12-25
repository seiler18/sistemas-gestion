import { filas } from '../data/catalogo.js'
import { portada } from '../data/portada.js'
import { TODAS, calcular } from '../integrador/calculo.js'
import { renderPlanta } from '../integrador/dibujo.js'
import { boton, titular } from '../nucleo/html.js'
import { elegirNormas, renderCuenta, renderResumen } from './integrador.js'

/* ============================================================
   PORTADA — qué ofrece y la planta de las seis normas

   El HTML sale con las seis elegidas: es lo que ve quien llega sin JavaScript
   y lo que lee un buscador.
   ============================================================ */

export const renderPortada = () => `
  <section class="portada portada--planta plano" id="inicio" aria-labelledby="portada-titulo">
    <div class="ancho portada-texto">
      <div class="portada-mensaje">
        ${titular(portada.titulo, { etiqueta: 'h1', id: 'portada-titulo' })}
        <p class="bajada">${portada.bajada}</p>
        <div class="acciones">${portada.acciones.map(boton).join('')}</div>
      </div>
      <div class="integrador" data-integrador>
        <div class="planta">
          ${renderPlanta()}
          <p class="planta-tema" data-tema-actual data-vacio="${portada.pista}" aria-hidden="true">${portada.pista}</p>
        </div>
        ${elegirNormas(TODAS)}
        ${renderResumen(TODAS)}
        ${renderCuenta(calcular(filas, TODAS).cuenta)}
      </div>
    </div>
  </section>`
