/* ============================================================
   RECURSOS — material propio y abierto

   Se nombra solo lo que ya existe: quien abre el enlace tiene que encontrar lo
   que se le prometió. NUNCA se publica aquí el PDF de una norma, un extracto ni
   una traducción.
   ============================================================ */

import { filas } from './catalogo.js'

export const recursos = {
  rotulo: 'Para usar hoy, sin registro',
  titulo: 'Recursos abiertos',

  plazos: {
    titulo: 'Las ediciones 2026 ya se publicaron',
    texto: 'Su certificado de 2015 tiene fecha de término.',
    enlaces: [
      { label: 'Guía ISO 9001:2026', href: 'guias/iso-9001-2026/', icono: 'book-open', tipo: 'primario' },
      { label: 'Guía ISO 14001:2026', href: 'guias/iso-14001-2026/', icono: 'leaf', tipo: 'linea' },
    ],
  },

  items: [
    {
      dibujo: 'cruce',
      titulo: 'Mapa de correspondencia',
      texto: `En qué cláusula trata cada norma los mismos ${filas.length} temas.`,
      enlace: { label: 'Abrir el mapa', href: 'correspondencia/' },
    },
    {
      dibujo: 'arbol',
      titulo: 'ISO Toolkit',
      texto: 'Ocho métodos paso a paso y un programa que arma las carpetas y la lista maestra.',
      enlace: { label: 'Ver en GitHub', href: 'https://github.com/seiler18/iso-toolkit' },
    },
  ],
}
