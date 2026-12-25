/* ============================================================
   QUIÉN SOY

   NO PUEDE APARECER AQUÍ: el nombre del empleador, sus certificaciones, su
   organismo certificador, sus clientes ni un hallazgo. «Gestiono a diario un
   sistema integrado» es una habilidad y se puede decir; «en tal empresa
   logramos X» es información de la empresa y no.

   TÍTULO ÚNICO: «auditor interno». No líder, no externo, no acreditado.
   Los cursos salen de los certificados publicados en el currículum.
   ============================================================ */

export const quien = {
  rotulo: 'Quién está detrás',
  titulo: 'Opero estas normas a diario',
  parrafos: [
    'Soy Jesús Seiler. Gestiono un sistema integrado de gestión multinorma y he preparado y vivido auditorías de vigilancia y de recertificación.',
    'Además desarrollo software. Por eso el sistema que dejo no es solo una carpeta ordenada: también puede avisar, calcular y registrar por su cuenta.',
  ],
  // El título va con su país: es venezolano.
  pie: [['Auditor interno', 'en 6 normas ISO'], ['Ingeniero civil,', 'U. del Zulia, Venezuela']],
  tituloCursos: 'Cursos de auditor interno',
  cursos: [
    { normas: 'ISO/IEC 27001:2022', tema: 'Seguridad de la información', horas: 16, fecha: 'septiembre de 2025' },
    { normas: 'ISO 9001 · 14001 · 45001', tema: 'Sistemas integrados', horas: 16, fecha: 'diciembre de 2025' },
    { normas: 'ISO/IEC 20000-1:2018', tema: 'Servicios de TI', horas: 40, fecha: 'mayo de 2026' },
    { normas: 'ISO 22301:2019', tema: 'Continuidad del negocio', horas: 40, fecha: 'mayo de 2026' },
  ],
  enlace: { label: 'Ver los certificados', href: 'https://seiler18.github.io/Curriculo/#Certificados', icono: 'award' },
}
