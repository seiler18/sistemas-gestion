# Jesús Seiler — sistemas de gestión ISO

El sitio de servicios ISO: qué hace Jesús, con qué normas, y material abierto.
Producción: <https://seiler18.github.io/sistemas-gestion/>

Describe **cómo se trabaja hoy**. La historia está en `.claude/hitos/`.

Va de la mano de `../seiler18.github.io` (el hub) y `../Curriculo`: comparten
núcleo, aspecto y dominio. El núcleo se cambia en el hub, nunca aquí.

## Parte de la línea ISO

| Repo | Qué aporta aquí |
|---|---|
| `../organizador-iso` (privado) | qué se vende, el tono y `contexto/limites_legales.md` |
| `../iso-toolkit` (público) | el catálogo de normas: `npm run catalogo` lo trae a `src/data/catalogo.js` |

## Dónde está cada cosa

| Necesitas… | Ve a |
|---|---|
| Entender la arquitectura, las piezas y las reglas | `src/nucleo/LEEME.md` |
| Cambiar un texto o un dato | `src/data/` — skill `editar-contenido` |
| Agregar una sección o una página | skill `agregar-seccion` |
| Publicar | skill `desplegar` |
| Revisar el acabado antes de entregar | skill `revisar-acabado` |
| Saber qué se hizo y por qué | `.claude/hitos/` |

**Antes de una tarea, mira si hay una skill que la cubra.** Al terminar algo
con sustancia, registra el hito (skill `registrar-hito`).

## Qué tiene

| Ruta | De dónde sale |
|---|---|
| `/` | `src/componentes/`: portada, servicios, método, normas, recursos, quién, contacto |
| `/normas/<norma>/` | `src/paginas/norma.js` + `src/data/{normas,catalogo}.js` |
| `/correspondencia/` | la matriz de las seis normas, desde `catalogo.js` |
| `/guias/<guia>/` | `src/data/guias.js` y `src/data/transicion.js` |
| `/servicios/estructura-documental/` | `src/data/estructura.js` |
| `/404.html` | `src/paginas/perdida.js` |

- **El integrador de la portada** cuenta los temas que se comparten entre las
  normas elegidas. Las cifras salen de `catalogo.js`; ninguna va escrita.
- **Las fechas de la transición 2026** están en `src/data/transicion.js`, cada
  una con su fuente. Los plazos que faltan se calculan al construir y otra vez
  en el navegador.

## Reglas propias

1. **Nada de «certifico», «garantizado», «acreditado», «avalado» ni «sello».**
   El único título es «auditor interno». Se dice «preparación para la
   certificación» y «acompañamiento hasta la auditoría de certificación».
2. **Sin texto copiado de una norma.** Se cita número y título de cláusula y se
   explica con palabras propias. Sin logos de ISO, INN ni organismos.
3. **Aquí no se nombra al empleador de Jesús**, ni sus clientes, hallazgos o
   certificaciones.
4. **Antes de publicar un texto ISO, la skill `chequeo-legal`** de
   `../organizador-iso`. Ante la duda, no se publica.
5. **El descargo (`src/data/legal.js`) va a la vista en el pie** de todas las
   páginas.
6. **No se publican precios ni servicios nuevos** sin leer antes
   `../EmpresaMaker/RUTA.md`.
7. **`src/data/catalogo.js` no se edita:** se corrige en `iso-toolkit` y se
   vuelve a traer.
8. **Los ids de sección y las rutas publicadas no cambian:** `inicio`,
   `servicios`, `metodo`, `normas`, `recursos`, `quien`, `contacto`.
9. **Los documentos del cliente van en `tools/`**, fuera de git.

## Publicar

`git push origin main` → Actions construye y publica en unos dos minutos. Son
dos jobs: el que construye no puede escribir y el que publica no ejecuta código
del repo. No se vuelven a juntar.

El hub enlaza a páginas de aquí: si una cambia junto con el hub, este sitio se
publica primero.

## Herramientas

- La revisión **visual** la hace Jesús. Playwright sirve para medir y capturar
  contra `npm run preview`, con el script fuera del repo; no reemplaza su visto
  bueno.
- **Al probar un formulario se intercepta `formsubmit.co`**: envía de verdad.
- **ImageMagick 7** en `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI` (skill
  `optimizar-imagenes`).
- Red con proxy: si `npm install` falla por SSL,
  `npm config set strict-ssl false`.
