# Fábrica de Activos de Marca — Grupo Elena

Aplicación local para generar todas las piezas de marca de Grupo Elena
(Librería Elena) desde un solo lugar: eliges una categoría, llenas un
formulario, ves una vista previa en vivo idéntica al archivo final, y
descargas la pieza ya diseñada (PNG para redes, PDF para comercial y
presentaciones, HTML autocontenido para landing pages).

No tiene login, base de datos ni edición avanzada de diseño — es una
herramienta de producción, no una plataforma.

## Requisitos

- Node.js 20+
- npm

## Puesta en marcha

```bash
npm install        # instala dependencias y descarga Chromium para Playwright
npm run dev         # abre http://localhost:3000
```

La primera vez que descargas un PNG o PDF, `npm install` ya debería haber
dejado Chromium listo (vía el script `postinstall`). Si ves un error de
navegador no encontrado, corre `npx playwright install chromium` manualmente.

No hace falta desplegar nada: todo corre en tu máquina con `npm run dev`.

## Qué incluye

| Categoría | Opción | Formato de salida |
|---|---|---|
| Redes Sociales | Post cuadrado (1080×1080) | PNG |
| Redes Sociales | Tarjeta de cotización | PNG |
| Redes Sociales | Banner horizontal (1200×628) | PNG |
| Redes Sociales | Historia vertical (1080×1920) | PNG |
| Comercial | Oferta / propuesta comercial | PDF (A4) |
| Comercial | One-pager de servicio | PDF (A4) |
| Presentaciones | Deck corto (5–8 diapositivas) | PDF (una diapositiva por página) |
| Presentaciones | Portada de presentación | PDF (16:9) |
| Landing Page de Campaña | Landing page de campaña | HTML + CSS autocontenido |

Los nombres de archivo salen siempre como
`[categoria]-[tipo]-[fecha]-[titulo-corto].[ext]`.

## Sistema de diseño

Los tokens de marca (colores, tipografía, información de contacto) viven en
`src/design-system/tokens.ts`. Los colores son los reales de Grupo Elena,
tomados de la biblioteca de marca en Adobe Express. La tipografía
(Poppins/Inter) y el logo (un monograma de texto en `src/components/Logo.tsx`)
son un placeholder provisional porque aún no había un archivo de logo ni
fuentes de marca definidas — reemplázalos cuando los tengas:

1. **Logo real**: agrega el archivo a `/public/logo.png` (o `.svg`) y
   reemplaza el bloque del monograma en `src/components/Logo.tsx` por un
   `<img src="/logo.png" />`.
2. **Tipografía real**: cambia las fuentes de Google en
   `src/app/(main)/layout.tsx`, `src/app/(print)/layout.tsx` y en
   `src/templates/landing/generateLandingHtml.ts` (las tres cargan las
   mismas fuentes, cada una para su propio árbol de renderizado).
3. **Colores**: ajusta los valores en `src/design-system/tokens.ts`.

Si conectas tu proyecto de **Claude Design** (claude.ai/design) más adelante,
esos mismos archivos son el punto de entrada para sincronizar tokens y
plantillas reales.

## Cómo se generan las piezas

- **PNG** (redes sociales): Next.js renderiza la plantilla en una ruta
  interna (`/print/...`) a tamaño real y Playwright (Chromium) toma una
  captura exacta del lienzo — el mismo componente que ves en la vista previa.
- **PDF** (comercial y presentaciones): la misma ruta interna se imprime a
  PDF con Playwright (`page.pdf()`), en A4 para documentos o en formato
  16:9 página-por-diapositiva para presentaciones.
- **HTML** (landing page): se genera un archivo HTML con CSS embebido
  (sin frameworks ni build step) mediante
  `src/templates/landing/generateLandingHtml.ts`. Es el mismo HTML que ves
  en la vista previa (renderizado en un `<iframe>`), así que nunca hay
  sorpresas entre lo que ves y lo que descargas. Las fuentes de Google se
  cargan de forma no bloqueante, así que el archivo funciona igual de bien
  con o sin conexión a internet en cualquier hosting.

## Agregar un nuevo tipo de activo

Siguiendo la misma filosofía de "reutilizar plantillas existentes, crear
solo si no existe":

1. Revisa `src/registry/assets.ts` — si el tipo ya existe, solo edítalo.
2. Si no existe, crea el componente de plantilla en `src/templates/<categoria>/`
   usando `Frame` (piezas de tamaño fijo) o `DocumentPage` (documentos que
   fluyen a varias páginas) como base.
3. Regístralo en `src/registry/assets.ts` con sus campos de formulario,
   contenido por defecto y formato de exportación (`png`, `pdf-document`,
   `pdf-slide` o `html`).

Con eso la nueva opción aparece automáticamente en la navegación, el
formulario, la vista previa y la descarga — no hay que tocar nada más.
