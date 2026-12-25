/* ============================================================
   CONTACTO

   NUNCA va aquí una clave: esto se publica en claro. El formulario usa
   FormSubmit, que no necesita credenciales. Los motivos salen en el asunto del
   correo, y los servicios enlazan aquí con uno ya elegido (`motivo`).
   ============================================================ */

export const contacto = {
  rotulo: 'Primera conversación sin costo',
  titulo: 'Cuénteme qué le piden',
  correo: 'ichbinseiler@gmail.com',
  whatsapp: '56953292612',
  motivos: [
    'Un diagnóstico de brechas',
    'Ordenar la documentación',
    'Integrar otra norma',
    'Preparar una auditoría',
    'Pasar a la edición 2026',
    'Automatizar registros o indicadores',
    'Todavía no sé qué necesito',
  ],
  canales: [
    { icono: 'mail', nombre: 'Correo', valor: 'ichbinseiler@gmail.com', href: 'mailto:ichbinseiler@gmail.com' },
    { icono: 'whatsapp', nombre: 'WhatsApp', valor: '+56 9 5329 2612', href: 'https://wa.me/56953292612' },
    { icono: 'calendar-check', nombre: 'Agenda', valor: 'Elegir día y hora', href: 'https://seiler18.github.io/?motivo=iso#agenda' },
    { icono: 'map-pin', nombre: 'Dónde estoy', valor: 'Puerto Montt, Chile. Trabajo a distancia' },
  ],
}
