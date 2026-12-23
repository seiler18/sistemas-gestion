/* ============================================================
   PORTADA

   La `cinta` lleva solo cifras que se pueden demostrar si alguien las
   cuestiona — y en este sector alguien las cuestiona. Las seis normas están
   respaldadas por los cursos de auditor interno; el sistema integrado, por
   el trabajo diario. Nada de «+200 empresas asesoradas»: no las hay, y el
   gerente de calidad que lo lea lo nota.

   Tampoco se nombra al empleador. Ver briefing.md → Restricciones legales.
   ============================================================ */

export const hero = {
  antetitulo: 'ISO 9001 · 14001 · 45001 · 27001 · 22301 · 20000-1',
  bajada:
    'Casi todo lo que decide una certificación es documental: si la evidencia está estructurada y se encuentra, o si está repartida en carpetas que nadie sabe abrir. Levanto esa estructura —en SharePoint, Drive, Dropbox o donde ya trabajen— y la integro con el resto del sistema.',

  acciones: [
    // La agenda vive en el hub; `motivo=iso` la abre con el motivo elegido.
    { label: 'Agendar 20 minutos', href: 'https://seiler18.github.io/?motivo=iso#agenda', icon: 'fa-solid fa-calendar-check', externo: true },
    { label: 'Ver servicios', href: '#servicios', icon: 'fa-solid fa-arrow-down' },
  ],

  cinta: [
    { dato: '6', pie: 'normas ISO como auditor interno' },
    { dato: 'Anexo SL', pie: 'el núcleo común de las seis' },
    { dato: '4', pie: 'plataformas documentales habituales' },
  ],

  siguiente: 'servicios',
}
