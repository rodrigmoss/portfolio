# portfolio — CLAUDE.md

Web personal de Rodrigo Portillo. Sitio estático (HTML + CSS + JS planos, sin build ni
dependencias), publicado en Vercel. Lee también `docs/BITACORA.md` (historial y pendientes).

## Reglas
- **Nunca** poner correo ni teléfono en la web ni en el CV. El contacto es solo
  LinkedIn (`https://www.linkedin.com/in/rodrigo-portillo-b22568b7`) y GitHub
  (`https://github.com/rodrigmoss`).
- El **texto de la web va en inglés**. El README también, porque es la portada
  pública del repo. Las conversaciones, commits y docs, en español.
- Los datos (fechas, cifras, empresas) salen del CV (`cv.pdf`). No inventar logros ni métricas.
- Sin frameworks ni dependencias npm salvo que Rodrigo lo pida. Si un cambio lo exige,
  justifícalo antes.
- Sin fechas "ahora" hardcodeadas: `main.js` calcula "now", el fin del roadmap y el año del pie.

## Estructura
```
index.html             Contenido (hero, how I work, tickets por estado, roadmap, toolkit, contacto)
404.html               Página de error autocontenida (estilos inline)
cv.pdf                 CV descargable (sin correo ni teléfono)
assets/css/styles.css  Estilos. Tokens en :root
assets/js/main.js      Roadmap (Gantt), año del pie, estado activo de la barra sticky
assets/favicon.svg     Logo (forma de hoja azul #2c4fa3)
```

## Concepto de diseño
Tablero tipo Linear: cada rol o proyecto es un *ticket* y su estado se codifica con color
y con una línea de 5 segmentos que se llena (`.bars`): 01 Inbox → 02 Ready → 03 In progress →
04 In review → 05 Done. Sin iconos de círculo (se quitaron en el rediseño de nov. 2026).
Las secciones se ordenan "active work first": In progress, In review, Done, Ready, Inbox.
El foco es el trabajo actual como *product builder*: "How I work" (los 5 estados como método)
e "In progress" (banda oscura) mandan; "Done" es un log compacto y el detalle vive en el CV.

- Fondo `--bg #dce4df`, tinta `--ink #1e1a17`, tarjeta `--card #f2eee6`.
- Estados `--s1`…`--s5`. Se aplican con el atributo `data-s="1..5"`, que fija `--c` (color) y
  `--f` (relleno) para todo `.bars` y las barras del Gantt. El color solo vive en el CSS.
- Tipografía: Archivo (titulares 800, texto) e IBM Plex Mono (etiquetas). Google Fonts.
- Botones rectos con borde de 1px. Esquinas asimétricas solo en el logo y las barras del Gantt.
- Breakpoints: 900px y 620px. Comprobar siempre en móvil (sin scroll horizontal).

## Dónde se edita cada cosa
- Tickets y log de "Done": `index.html`. El contador de cada estado en `.statebar` se actualiza a mano.
- Roadmap: array `rows` en `main.js` (`a`/`b` = año decimal de inicio/fin, `st` = estado).

## Flujo de trabajo
1. Rama nueva desde `main` → cambios → commit → push → pull request.
2. Vercel crea una URL de vista previa por cada PR. Rodrigo la revisa.
3. Fusionar con **Squash and merge**. Cada push a `main` se publica en
   https://rodrigoportillo.vercel.app (proyecto `rodrigoportillo` del equipo `entrelampistas-projects`).

## Verificar antes de commit
```bash
python3 -m http.server 8000
```
Abrir con Playwright (Chromium está preinstalado en las sesiones en la nube) a 1280px y en
iPhone 13: cero errores en consola, Gantt dibujado, sin overflow horizontal,
`cv.pdf` responde 200. Desde las sesiones en la nube **no se puede abrir `*.vercel.app`**
(lo bloquea el proxy): para la web publicada hay que pedirle una captura a Rodrigo.

## Editar el CV (PDF)
No hay fuente editable del CV en el repo, solo el PDF. Para cambios pequeños se usa
PyMuPDF (`pip install pymupdf`, `import pymupdf`): tachar con `add_redact_annot` +
`apply_redactions` y reinsertar texto con la fuente incrustada (`doc.extract_font(xref)`
→ `page.insert_font`). La fuente incrustada es un subconjunto: solo tiene los glifos que ya
usaba el PDF. Para cambios grandes, pedir a Rodrigo el original o rehacer el CV como HTML →
PDF con el mismo estilo.
