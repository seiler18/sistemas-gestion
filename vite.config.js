import { defineConfig } from 'vite'
import { paginasEstaticas } from './src/nucleo/paginas-vite.js'

export default defineConfig({
  /* El nombre del repo, entre barras: es la carpeta donde lo publica GitHub
     Pages. Con otra cosa el HTML carga y todo lo demás da 404. */
  base: '/sistemas-gestion/',
  plugins: [paginasEstaticas()],
  build: { assetsInlineLimit: 0, modulePreload: { polyfill: false } },
})
