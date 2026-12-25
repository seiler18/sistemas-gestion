import { site } from './site.js'

export const portada = {
  // Espacios duros: que cada renglón diga algo entero.
  titulo: 'Su sistema de\u00a0gestión, ordenado y\u00a0listo para\u00a0auditar',
  bajada: 'Estructura documental, diagnóstico de brechas e integración de normas ISO para empresas de Chile.',
  acciones: [
    { ...site.accion, tipo: 'primario' },
    { label: 'Ver servicios', href: '#servicios', icono: 'layers', tipo: 'linea' },
  ],
  pista: 'Cada bloque es un tema del sistema',
}
