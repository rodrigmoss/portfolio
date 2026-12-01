# rodrigoportillo

Web personal de Rodrigo Portillo. Sitio estático, sin build: HTML, CSS y JS planos.

Publicada en https://rodrigoportillo.vercel.app. Contexto para trabajar con Claude: `CLAUDE.md`;
historial y pendientes: `docs/BITACORA.md`.

La idea de diseño es un tablero tipo Linear: cada rol y proyecto es un *ticket*, y el
color y una línea de cinco segmentos que se va llenando indican su estado (Inbox → Ready → In progress →
In review → Done).

## Estructura

```
index.html            Contenido de la página
404.html              Página de error
cv.pdf                CV descargable
assets/css/styles.css Estilos (variables de color y tipografía en :root)
assets/js/main.js     Roadmap (Gantt) y barra sticky
assets/favicon.svg    Favicon
```

## Desarrollo local

```bash
python3 -m http.server 8000
```

Y abre http://localhost:8000.

## Dónde se edita cada cosa

- **Textos de los tickets, "How I work" y log de "Done"**: `index.html`.
- **Roadmap / Gantt**: array `rows` en `assets/js/main.js`. La línea "now" y el final
  del eje se calculan solos a partir de la fecha actual.
- **Colores de estado**: variables `--s1`…`--s5` en `styles.css`, aplicadas con `data-s="1..5"`.

## Despliegue

En **Vercel** (proyecto `rodrigoportillo`, dominio `rodrigoportillo.vercel.app`).
Cada push a `main` se publica solo; cada pull request genera una URL de vista previa.
Es un sitio estático: sin comando de build y con el directorio raíz como salida.
