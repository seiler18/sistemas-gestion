/* ============================================================
   IDENTIDAD DEL SITIO

   Vende un servicio a quien decide en una empresa. Lo que se puede decir y lo
   que no está en `../organizador-iso/contexto/limites_legales.md`; se lee antes
   de tocar un texto.
   ============================================================ */

const AGENDA = 'https://seiler18.github.io/?motivo=iso#agenda'

export const site = {
  lamina: 'iso',
  base: '/sistemas-gestion/', // la misma de vite.config.js; lo comprueba `npm run check`
  url: 'https://seiler18.github.io/sistemas-gestion/',
  nombre: 'Sistemas de gestión ISO | Jesús Seiler',
  persona: 'Jesús Seiler',
  oficio: 'Sistemas de gestión ISO',
  firma: 'Auditor interno en ISO 9001, 14001, 45001, 27001, 22301 y 20000-1.',
  colorBarra: '#0a2b45',

  menu: [
    { id: 'inicio', largo: 'Inicio', corto: 'Inicio', icono: 'house' },
    { id: 'servicios', largo: 'Servicios', corto: 'Servicios', icono: 'layers' },
    { id: 'normas', largo: 'Normas', corto: 'Normas', icono: 'shield-check' },
    { id: 'recursos', largo: 'Recursos', corto: 'Recursos', icono: 'book-open' },
    { id: 'quien', largo: 'Quién soy', corto: 'Quién soy', icono: 'user-round' },
    { id: 'contacto', largo: 'Contacto', corto: 'Contacto', icono: 'send' },
  ],
  accion: { label: 'Agendar 20 minutos', href: AGENDA, icono: 'calendar-check' },
  privacidad: 'https://seiler18.github.io/privacidad/',

  canales: [
    { label: 'ichbinseiler@gmail.com', href: 'mailto:ichbinseiler@gmail.com', icono: 'mail' },
    { label: 'WhatsApp', href: 'https://wa.me/56953292612', icono: 'whatsapp' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ichbinseiler/', icono: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/seiler18', icono: 'github' },
  ],
  cajetin: [
    ['Obra', 'Sistemas de gestión'],
    ['Ubicación', 'Puerto Montt, Chile'],
  ],

  imagen: { src: '/assets/img/og.jpg', alt: 'Sistemas de gestión ISO: seis normas sobre un mismo cimiento' },
  origenes: { conectar: ['https://formsubmit.co'], formularios: ['https://formsubmit.co'] },
}
