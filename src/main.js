/* Arranque del navegador. El HTML ya viene hecho: aquí solo va la conducta, y
   lo que usa una sola página se carga cuando esa página lo tiene. */

import { initEscenario } from './nucleo/escenario.js'
import { conEstilos } from './nucleo/estilos.js'
import { initNavegacion } from './nucleo/navegacion.js'
import { initRevelar } from './nucleo/revelar.js'
import { initTema } from './nucleo/tema.js'

conEstilos(() => {
  initTema()
  initEscenario()
  initNavegacion()
  initRevelar()
  document.documentElement.dataset.listo = '' // public/arranque.js lo espera

  const si = (selector, cargar) => document.querySelector(selector) && cargar()
  si('[data-integrador]', () => import('./cliente/integrador.js').then(m => m.initIntegrador()))
  si('[data-archivero]', () => import('./cliente/archivero.js').then(m => m.initArchivero()))
  si('[data-plazos]', () => import('./cliente/plazos.js').then(m => m.initPlazos()))
  si('form[data-formulario]', () => {
    import('./nucleo/formulario.js').then(m => m.initFormularios())
    import('./cliente/motivo.js').then(m => m.initMotivo())
  })
})
