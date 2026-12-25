---
name: editar-contenido
description: Cambiar textos, datos, tarjetas, imágenes o datos de contacto del sitio. Úsala cuando el usuario diga "cambia este texto", "corrige el teléfono", "añade un servicio", "quita esta tarjeta" o aporte contenido nuevo para una sección que ya existe.
---

# Editar el contenido

Casi todo es **un archivo de `src/data/`**. En `src/componentes/` se toca cómo se
ve, no lo que dice.

| Lo que quieren cambiar | Archivo de `src/data/` |
|---|---|
| Menú, pie, redes, imagen al compartir | `site.js` |
| Portada: titular, bajada, botones | `portada.js` |
| Servicios | `servicios.js` |
| La página de estructura documental | `estructura.js` |
| Cómo trabajo | `metodo.js` |
| Las seis normas y sus páginas | `normas.js` |
| Fechas de la transición 2026 | `transicion.js` |
| Las guías de las ediciones 2026 | `guias.js` |
| Recursos, quién soy, contacto | `recursos.js`, `quien.js`, `contacto.js` |
| El descargo del pie | `legal.js` |
| Temas, cláusulas y documentos por norma | **no se edita**: `npm run catalogo` |

Si no encuentras un texto: `grep -rn "el texto" src/`.

## Al escribir

- **La skill `pulido-web` manda en los textos.** Lo que más pesa: una frase se
  queda solo si cambia lo que alguien hace o entiende.
- **La bajada es una línea**, y si el título ya lo dijo, no va.
- **Fichas de la misma rejilla, de largo parecido.**
- **Ningún dato inventado.** Si falta una cifra o una fecha, se pregunta o se
  deja fuera.
- **Los iconos** se nombran como en `src/nucleo/iconos.js`. Uno nuevo se agrega
  en el hub y se lleva con `npm run nucleo`.
- **El correo y el teléfono** se repiten en `src/data/` y en los otros dos sitios:
  `grep -rn` en los tres antes de cambiarlos. En el currículum, además,
  `npm run pdf`.

## Antes de tocar un texto sobre ISO

1. Lee `../organizador-iso/contexto/limites_legales.md`.
2. Escribe qué tiene que demostrar la organización, no qué dice el párrafo. Se
   cita número y título de cláusula; el requisito, nunca.
3. Nada de «certifico», «garantizado», «acreditado», «avalado» ni «sello».
4. Pasa la skill `chequeo-legal` de `../organizador-iso` antes de publicar.

## Lo que tiene truco

- **El catálogo** se corrige en `../iso-toolkit/datos/catalogo_normas.json` y se
  trae con `npm run catalogo`. El integrador, el mapa y las páginas de cada
  norma cuentan desde ahí.
- **Una fecha de la transición** lleva su fuente al lado. Los plazos que faltan
  se calculan solos.
- **`motivo`** en un servicio tiene que ser igual a una opción de `contacto.js`:
  es la que queda elegida al pulsar «Consultar».

## Comprobar

```bash
npm run check
npm run dev
```

Si cambió la portada, `npm run redes -- --todas`: la imagen para compartir lleva
el titular.
