/* Cuatro fases, dibujadas como la misma obra en cuatro momentos
   (src/componentes/dibujos.js). Los límites son el filtro que evita el encargo
   equivocado: van a la vista. */

export const metodo = {
  rotulo: 'Cómo trabajo',
  titulo: 'De la conversación al traspaso',
  fases: [
    { dibujo: 'croquis', titulo: 'Conversación', texto: 'Veinte minutos. Si no es lo que hago, se lo digo ahí.' },
    { dibujo: 'acotado', titulo: 'Propuesta', texto: 'Alcance, entregables, plazo y precio fijo, por escrito.' },
    { dibujo: 'estructura', titulo: 'Trabajo', texto: 'Documentos hechos para su organización, no plantillas con el nombre cambiado.' },
    { dibujo: 'edificio', titulo: 'Traspaso', texto: 'Su equipo opera el sistema sin mí.' },
  ],
  limites: [
    { icono: 'clock', texto: 'Dedico <strong>entre 8 y 10 horas por semana</strong>: tomo encargos acotados.' },
    { icono: 'scale', texto: '<strong>No audito lo que implementé</strong> ni emito certificados: es el principio de imparcialidad.' },
    { icono: 'building-2', texto: 'Mi experiencia es en <strong>servicios y sistemas de información</strong>. En otro rubro se lo advierto antes.' },
  ],
}
