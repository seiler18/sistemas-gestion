/* ============================================================
   ESTRUCTURA DOCUMENTAL — la página del servicio principal

   El árbol es el del iso-toolkit: genérico y de autoría propia. Ningún nombre
   de carpeta, código ni formato sale de una organización real.
   ============================================================ */

export const estructura = {
  slug: 'servicios/estructura-documental',
  titulo: 'Que el documento vigente aparezca a la primera',
  seo: 'Estructura documental ISO en SharePoint, Drive o Dropbox',
  descripcion: 'Carpetas, códigos, versiones y plazos de retención para su sistema de gestión ISO, en SharePoint, Google Drive o Dropbox. Alcance cerrado y precio fijo. Chile.',
  bajada: 'La estructura documental de su sistema de gestión, en la herramienta que ya usa.',

  arbolTitulo: 'Un tronco común, no una carpeta por norma',
  arbolBajada: 'Quite o sume normas y vea qué cambia.',
  // [carpeta, qué guarda, norma si es propia de una]
  arbol: [
    ['00 Común', 'sirve a todas', '', [
      ['4 Contexto', 'partes interesadas, alcance, mapa de procesos'],
      ['5 Liderazgo', 'política integrada, roles y responsabilidades'],
      ['6 Planificación', 'riesgos, objetivos, cambios'],
      ['7 Apoyo', 'competencias, comunicación, lista maestra'],
      ['9 Evaluación', 'indicadores, auditoría, revisión por la dirección'],
      ['10 Mejora', 'un solo registro de no conformidades'],
    ]],
    ['10 Calidad', 'clientes, proveedores, no conformes', '9001'],
    ['20 Ambiente', 'aspectos, requisitos legales, emergencias', '14001'],
    ['30 Seguridad y salud', 'peligros, participación, incidentes', '45001'],
    ['40 Información', 'Declaración de Aplicabilidad y controles', '27001'],
    ['50 Continuidad', 'análisis de impacto, planes, ejercicios', '22301'],
    ['60 Servicios de TI', 'catálogo, acuerdos, incidentes, cambios', '20000-1'],
    ['90 Registros', 'la evidencia, por año', ''],
  ],

  incluyeTitulo: 'Qué queda resuelto',
  incluye: [
    ['Jerarquía', 'Cada documento tiene un solo lugar, y se llega a él sin preguntar.'],
    ['Codificación', 'El código dice qué tipo de documento es y de qué proceso, y no cambia cuando cambia la versión.'],
    ['Versiones', 'Se ve la vigente. Las anteriores quedan guardadas y marcadas como obsoletas.'],
    ['Retención', 'Cuánto se guarda cada registro, quién responde por él y qué pasa al cumplirse el plazo.'],
    ['Trazabilidad', 'Quién lo hizo, quién lo revisó, quién lo aprobó y cuándo.'],
  ],

  plataformasTitulo: 'Sobre lo que ya paga',
  plataformas: [
    { icono: 'database', nombre: 'SharePoint', texto: 'Bibliotecas con metadatos, versiones y aprobación de contenido.' },
    { icono: 'folder-tree', nombre: 'Google Drive', texto: 'Unidades compartidas, historial de versiones y permisos por carpeta.' },
    { icono: 'cloud', nombre: 'Dropbox', texto: 'Carpetas de equipo, historial de versiones y permisos por carpeta.' },
  ],
}
