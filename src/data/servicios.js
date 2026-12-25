/* ============================================================
   SERVICIOS

   Se entra por la situación de quien lee, no por el nombre del servicio: es lo
   que reconoce primero. `motivo` es la opción que deja elegida en el
   formulario (src/data/contacto.js).

   LENGUAJE. Nada de «certifico», «certificación garantizada» ni «acreditado»:
   certificar solo lo hace un organismo acreditado (ISO/IEC 17021-1). Se dice
   «preparación para» y «acompañamiento hasta».

   PRECIOS: no se publican. La promesa es «precio fijo, no por horas».
   No se agregan servicios nuevos sin que Jesús lo pida.
   ============================================================ */

export const servicios = {
  rotulo: 'Qué le está pasando',
  titulo: 'Servicios',
  bajada: 'Alcance cerrado y precio fijo, no por horas.',

  principal: {
    situacion: 'Nadie encuentra el documento vigente',
    titulo: 'Estructura documental del sistema',
    texto: 'Carpetas, códigos, versiones y plazos de retención sobre la herramienta que ya usa: SharePoint, Google Drive o Dropbox.',
    enlace: { label: 'Ver cómo se arma', href: 'servicios/estructura-documental/' },
    motivo: 'Ordenar la documentación',
    // [cómo se llama hoy, código, cómo queda, versión]
    archivos: [
      ['Política FINAL v3 (2).docx', 'POL-01', 'Política integrada', 'v4'],
      ['matriz riesgos copia.xlsx', 'MAT-02', 'Matriz de riesgos', 'v7'],
      ['procedimiento NUEVO.docx', 'PRO-05', 'Gestión de cambios', 'v2'],
      ['Copia de indicadores.xlsx', 'IND-01', 'Cuadro de indicadores', 'v12'],
      ['escaneo0043.pdf', 'REG-11', 'Revisión por la dirección', '2026'],
    ],
  },

  otros: [
    {
      icono: 'search',
      situacion: 'No sabemos por dónde partir',
      titulo: 'Diagnóstico de brechas',
      texto: 'Qué le falta frente a la norma, ordenado por criticidad, con un plan de responsables y fechas.',
      motivo: 'Un diagnóstico de brechas',
    },
    {
      icono: 'layers',
      situacion: 'Nos piden otra norma',
      titulo: 'Integración de normas',
      texto: 'Lo común se hace una vez y sirve a todas: contexto, riesgos, auditoría interna y revisión por la dirección.',
      motivo: 'Integrar otra norma',
    },
    {
      icono: 'list-checks',
      situacion: 'La auditoría ya tiene fecha',
      titulo: 'Acompañamiento hasta la auditoría',
      texto: 'Qué evidencia preparar y qué le van a preguntar. El certificado lo decide el organismo acreditado.',
      motivo: 'Preparar una auditoría',
    },
    {
      icono: 'workflow',
      situacion: 'El indicador se arma a mano',
      titulo: 'Automatización del sistema',
      texto: 'Registros que se cargan solos e indicadores al día, con Power Automate, RPA, Power BI e IA.',
      motivo: 'Automatizar registros o indicadores',
    },
  ],
}
