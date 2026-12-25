/* ============================================================
   LAS SEIS NORMAS — la sección y las páginas /normas/iso-…/

   REGLA DE REDACCIÓN, NO NEGOCIABLE: cada texto responde a «¿qué tiene que
   demostrar la organización?», nunca a «¿qué dice el párrafo?». Las normas ISO
   son obra protegida (Ley 17.336) y en Chile las vende el INN: copiar un
   requisito, aunque sea una frase, o publicar un resumen que las reemplace es
   infracción. Citar número y título de cláusula sí se puede.

   Si un texto se parece frase a frase al de la norma, se reescribe. Ante la
   duda, no se publica. Se mide con la skill `chequeo-legal` de organizador-iso.

   Los documentos que pide cada una y lo que comparten salen de catalogo.js.
   ============================================================ */

export const normas = {
  rotulo: 'Un mismo cimiento',
  titulo: 'Las seis normas',
  bajada: 'Lo que cada una le pide demostrar.',
}

export const lista = [
  {
    id: '9001',
    slug: 'iso-9001',
    nombre: 'ISO 9001',
    tema: 'Calidad',
    icono: 'circle-check',
    edicion: 'ISO 9001:2026',
    corto: 'Que cumple lo que promete y no repite el mismo error.',
    titulo: 'ISO 9001, gestión de la calidad',
    seo: 'ISO 9001 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar una empresa para ISO 9001, qué documentos y registros le van a pedir y qué cambia con la edición 2026. Guía desde Puerto Montt, Chile.',
    bajada: 'Demostrar que sus procesos cumplen lo que el cliente espera, y que lo que falla se corrige.',
    demostrar: [
      ['A quién sirve y qué esperan', 'Quiénes son sus clientes y las demás partes interesadas, y cómo eso define lo que hace.'],
      ['Que los procesos están bajo control', 'Cada uno con su responsable, su forma de trabajo y su medición.'],
      ['Que revisa antes de comprometerse', 'Lo que pide el cliente se confirma antes de aceptar, y los cambios quedan escritos.'],
      ['Que lo no conforme no llega al cliente', 'Se identifica, se decide qué hacer con ello y queda registro de quién lo decidió.'],
      ['Que aprende', 'Una falla se investiga hasta la causa y se comprueba que no volvió.'],
    ],
    tropiezos: [
      'Cerrar una no conformidad con el arreglo del momento, sin buscar la causa.',
      'Un manual largo que nadie usa: un mapa de procesos y una lista maestra hacen mejor ese trabajo.',
      'Una revisión por la dirección que cuenta datos y no toma decisiones.',
    ],
  },
  {
    id: '14001',
    slug: 'iso-14001',
    nombre: 'ISO 14001',
    tema: 'Medio ambiente',
    icono: 'leaf',
    edicion: 'ISO 14001:2026',
    corto: 'Que sabe cómo impacta en el entorno y lo tiene controlado.',
    titulo: 'ISO 14001, gestión ambiental',
    seo: 'ISO 14001 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar una empresa para ISO 14001, qué documentos y registros le van a pedir y qué cambia con la edición 2026. Guía desde Puerto Montt, Chile.',
    bajada: 'Demostrar que conoce cómo su operación toca el entorno, y que cumple la normativa que le aplica.',
    demostrar: [
      ['Qué impacta y cuánto', 'Los aspectos ambientales de su operación y con qué criterio decidió cuáles importan más.'],
      ['Qué ley le aplica', 'Los requisitos legales identificados, y una evaluación periódica de que se cumplen.'],
      ['Que controla lo importante', 'Lo significativo tiene un control en la operación, también en lo que compra o contrata.'],
      ['Que está listo para una emergencia', 'Un derrame o un incendio tienen respuesta definida y ensayada.'],
      ['Que mejora con metas', 'Objetivos ambientales medibles, con responsable y seguimiento.'],
    ],
    tropiezos: [
      'Aspectos «significativos» sin criterio escrito que lo justifique.',
      'Una lista de leyes que nadie evalúa ni actualiza.',
      'Simulacros de emergencia que solo cubren a las personas y no al derrame.',
    ],
  },
  {
    id: '45001',
    slug: 'iso-45001',
    nombre: 'ISO 45001',
    tema: 'Seguridad y salud',
    icono: 'hard-hat',
    edicion: 'ISO 45001:2018',
    revision: 'Hay una nueva edición en preparación, prevista para 2027 y sin fecha confirmada. Hoy se certifica con la de 2018.',
    corto: 'Que protege a su gente, y que su gente participa.',
    titulo: 'ISO 45001, seguridad y salud en el trabajo',
    seo: 'ISO 45001 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar una empresa para ISO 45001, qué documentos y registros le van a pedir y dónde se suele fallar. Guía desde Puerto Montt, Chile.',
    bajada: 'Demostrar que conoce los peligros a los que expone a su gente y que los controla con medidas reales.',
    demostrar: [
      ['Qué peligros hay', 'Identificados por tarea, evaluados con un método escrito y al día.'],
      ['Que elimina antes que protege', 'Primero quitar o reemplazar el peligro; el casco y los guantes son lo último.'],
      ['Que los trabajadores participan', 'Opinan y deciden, con registro. En Chile se apoya en el Comité Paritario.'],
      ['Que cumple la ley', 'Los requisitos legales de seguridad y salud, identificados y evaluados cada cierto tiempo.'],
      ['Que investiga los incidentes', 'También los que no dejaron lesionados, hasta la causa.'],
    ],
    tropiezos: [
      'Participación que se reduce a firmar una lista de asistencia.',
      'Matriz de peligros copiada de otra empresa.',
      'Investigaciones que terminan en «falta de atención del trabajador».',
    ],
  },
  {
    id: '27001',
    slug: 'iso-27001',
    nombre: 'ISO/IEC 27001',
    tema: 'Seguridad de la información',
    icono: 'lock',
    edicion: 'ISO/IEC 27001:2022',
    corto: 'Que protege la información que importa, y sabe por qué así.',
    titulo: 'ISO/IEC 27001, seguridad de la información',
    seo: 'ISO 27001 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar una empresa para ISO/IEC 27001, qué es la Declaración de Aplicabilidad y qué documentos le van a pedir. Guía desde Puerto Montt, Chile.',
    bajada: 'Demostrar qué información le importa, qué riesgos corre y por qué eligió esos controles y no otros.',
    demostrar: [
      ['Qué protege', 'La información y los activos que importan, con su dueño.'],
      ['Con qué criterio mide el riesgo', 'Un método definido, con el nivel que la dirección acepta.'],
      ['Qué controles eligió y por qué', 'La Declaración de Aplicabilidad recorre los 93 del Anexo A: cuáles aplica, cuáles no y la razón.'],
      ['Que los controles funcionan', 'Un respaldo que se restauró de verdad, unos accesos que se revisaron.'],
      ['Quién acepta lo que queda', 'El riesgo residual, aprobado por su propietario.'],
    ],
    tropiezos: [
      'Hacer la Declaración de Aplicabilidad antes que los riesgos.',
      'Excluir controles para ahorrar trabajo, con una justificación de una palabra.',
      'Dar por implementado un respaldo que nunca se restauró.',
    ],
  },
  {
    id: '22301',
    slug: 'iso-22301',
    nombre: 'ISO 22301',
    tema: 'Continuidad del negocio',
    icono: 'life-buoy',
    edicion: 'ISO 22301:2019',
    corto: 'Que puede seguir operando cuando algo grave falla.',
    titulo: 'ISO 22301, continuidad del negocio',
    seo: 'ISO 22301 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar una empresa para ISO 22301: análisis de impacto, estrategias, planes y ejercicios. Documentos que le van a pedir. Desde Puerto Montt, Chile.',
    bajada: 'Demostrar cuánto puede estar detenida cada actividad, y que tiene un plan probado para volver.',
    demostrar: [
      ['Qué no puede detenerse', 'El análisis de impacto dice qué actividades van primero y en cuánto tiempo hay que recuperarlas.'],
      ['Que la estrategia alcanza', 'Los recursos elegidos permiten cumplir esos tiempos.'],
      ['Que hay un plan ejecutable', 'Quién lo activa, con qué criterio y qué hace cada uno.'],
      ['Que se probó', 'Ejercicios con informe, conclusiones y mejoras cerradas.'],
      ['Que se avisa a tiempo', 'A quién se comunica durante la interrupción, y por dónde.'],
    ],
    tropiezos: [
      'Escribir planes sin hacer antes el análisis de impacto.',
      'Declarar que se pierde una hora de datos con un respaldo diario.',
      'Un plan guardado solo en el sistema que puede caerse.',
    ],
  },
  {
    id: '20000-1',
    slug: 'iso-20000-1',
    nombre: 'ISO/IEC 20000-1',
    tema: 'Servicios de TI',
    icono: 'headset',
    edicion: 'ISO/IEC 20000-1:2018',
    corto: 'Que sus servicios de TI se gestionan, no solo se prestan.',
    titulo: 'ISO/IEC 20000-1, gestión de servicios de TI',
    seo: 'ISO 20000-1 en Chile: qué pide y qué documentos preparar',
    descripcion: 'Qué tiene que demostrar un proveedor de TI para ISO/IEC 20000-1: catálogo, acuerdos de servicio, incidentes, cambios y capacidad. Desde Puerto Montt, Chile.',
    bajada: 'Demostrar qué servicios ofrece, con qué compromisos, y cómo maneja incidentes, cambios y capacidad.',
    demostrar: [
      ['Qué servicios presta', 'Un catálogo vigente y un plan que dice cómo se gestionan.'],
      ['Qué prometió', 'Acuerdos de servicio con metas, e informes que muestran si se cumplen.'],
      ['Que resuelve y aprende', 'Incidentes, solicitudes y problemas se tratan distinto, y se nota en los registros.'],
      ['Que cambia con control', 'Todo cambio se evalúa, se aprueba y se puede deshacer.'],
      ['Que responde por terceros', 'Lo que opera un proveedor también es su responsabilidad.'],
    ],
    tropiezos: [
      'Confundir incidente con problema: uno repone el servicio, el otro quita la causa.',
      'Acuerdos de servicio que nadie mide.',
      'Una base de configuración que no se verifica nunca.',
    ],
  },
]

export const norma = id => lista.find(n => n.id === id)
