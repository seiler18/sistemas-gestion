# 0007 — Rediseño: la planta de seis normas

- **Fecha:** 2026-12-25
- **Estado:** completado; falta el visto bueno visual de Jesús
- **Commits:** el commit que acompaña a este hito

## Contexto
Es la parte de este sitio en el rediseño de los tres. La idea, el núcleo común,
la seguridad y las mediciones están en el hito 0011 de `../seiler18.github.io`.

Además, el sitio había quedado atrás: mostraba ISO 9001:2015 como vigente cuando
la 2026 salió en septiembre, y decía que el mapa de normas estaba «en
construcción» cuando `iso-toolkit` ya lo tenía.

## Qué se hizo
- **Portada con el integrador:** un cimiento con los temas y una torre por norma.
  Al sumar normas se ve cuántos temas se comparten y cuántos quedan por resolver.
  Las cifras se cuentan desde el catálogo.
- **Una página por norma**, con lo que comparte con las otras cinco, lo propio y
  los documentos que pide.
- **`/correspondencia/`:** la matriz de las seis normas.
- **Dos guías de las ediciones 2026** (9001 y 14001) y los plazos de transición,
  cada fecha con su fuente. Los días que faltan se calculan.
- **`/servicios/estructura-documental/`**, con las carpetas según las normas que
  se elijan.
- **`npm run catalogo`** trae los datos de `iso-toolkit`. Al revisarlos se
  corrigieron allá descripciones y cláusulas (hito 0009 de `organizador-iso`).

## Decisiones y alternativas descartadas
- **Solo cambios confirmados de las ediciones 2026.** Lo que las fuentes cuentan
  distinto quedó fuera, y la revisión de la 45001 y la 22301 se nombra sin fecha.
- **Los mismos cinco servicios y sin precios** mientras la compuerta A de
  `EmpresaMaker/RUTA.md` siga cerrada.
- **Sin sellos ni logos de normas:** las torres llevan el número.
- **El descargo, a la vista en el pie** de todas las páginas.

## Consecuencias
- Una norma que cambie se corrige en `iso-toolkit` y se trae con
  `npm run catalogo`; `catalogo.js` no se edita.
- `src/data/transicion.js` se revisa cuando el INN publique la NCh 45001 nueva o
  cuando venza un plazo (el primero, el 31 de octubre de 2027).
- Pages se sirve desde Actions; la rama `gh-pages` quedó sin uso.

## Pendiente
- Visto bueno visual de Jesús.
- La carpeta `assets/` de la raíz (dos imágenes viejas) ya no se usa: se puede
  borrar.
- La sección de Meglier, cuando el canal tenga dos o tres videos.
