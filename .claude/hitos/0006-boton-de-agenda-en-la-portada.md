# 0006 — La portada enlaza a la agenda del hub

- **Fecha:** 2026-12-23
- **Estado:** completado
- **Commits:** el commit que acompaña a este hito

## Contexto
La portada llevaba a leer servicios o al formulario. El hub tiene desde hoy una
sección para pedir 20 minutos (hito 0009 de `seiler18.github.io`).

## Qué se hizo
`src/data/hero.js`: «Agendar 20 minutos» es el botón principal y abre la agenda
del hub con el motivo ISO elegido. «Ver servicios» pasa a secundario.

## Decisiones y alternativas descartadas
- **Una sola agenda, en el hub.** Copiarla aquí serían dos horarios que mantener.
- **Sale «Escríbeme» de la portada.** Contacto sigue en el menú; tres botones
  repartían la atención.

## Consecuencias
Si en el hub cambia el id de la sección `agenda` o el del motivo, este enlace
deja de abrirla bien. Horarios y motivos: `src/data/agenda.js` del hub.

## Pendiente
Ninguno.
