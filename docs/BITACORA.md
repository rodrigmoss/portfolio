# Bitácora

## Estado actual (2026-11-17)
- Web publicada en Vercel desde `main`: https://rodrigoportillo.vercel.app
- Repo: `rodrigmoss/rodrigoportillo`. PR #1 fusionado (con merge normal, no squash).

## Pendiente
- [ ] **Privacidad del historial.** El commit `40d0d75` (en `main`, vía el PR #1) aún
      contiene el CV con el teléfono y el correo en `index.html`. Los archivos actuales están
      limpios. Solución recomendada: hacer el repo **privado** (Vercel sigue desplegando y la
      web sigue siendo pública). Reescribir `main` no basta: GitHub conserva `refs/pull/1/head`.
- [ ] Borrar la rama `claude/tender-lovelace-ln7mua` cuando no se use.
- [ ] Opcional: dominio propio en Vercel (Domains → ➕ y configurar DNS).
- [ ] Opcional: imagen Open Graph (`og:image`) para cuando se comparta el enlace.

## Historial
### 2026-11-17 · Rediseño "product builder"
- Petición de Rodrigo: look más *high profile*, foco en proyectos actuales y forma de trabajar;
  el detalle de la trayectoria va al CV. Quitar los círculos de estado, más abstracto.
- Círculos → línea de 5 segmentos (`.bars`, CSS puro con `data-s`). `COLORS`/`pie()` eliminados de JS.
- Nuevo hero ("I build products with agents in the loop") con escalera de estados y cifras clave.
- Nueva sección "How I work now": Signal → Spec → Build → Evaluate → Measure, mapeada a los 5 estados.
- "In progress" en banda oscura con más detalle (sacado del CV). "Done" pasa a log compacto con
  cifra destacada; se quitan el panel de detalle (objeto `D`) y la sección de cifras.
### 2026-11-11 · Montaje inicial (PR #1)
- Punto de partida: un zip con `index.html` (todo inline) y `cv.pdf`.
- CSS y JS separados en `assets/`. Contenido sin cambios.
- Roadmap: "now", el final del eje y el año del pie se calculan con la fecha actual
  (antes `NOW=2026.85` fijo).
- Enlace de GitHub → `github.com/rodrigmoss` (antes `github.com/` vacío, con un TODO).
- Añadidos: favicon, meta Open Graph, `404.html`, `robots.txt`, README.
- **Quitados correo y teléfono** de la web y del CV, a petición de Rodrigo. Contacto:
  botón principal "Message me on LinkedIn" + GitHub + CV. En el CV, la línea de contacto es
  "Barcelona, Spain (GMT+1) · linkedin.com/in/…" con enlace.
- Primero se preparó un despliegue en GitHub Pages; se quitó al elegir Vercel.
- Intento de reescribir el historial para borrar el commit con datos personales:
  bloqueado (force push no permitido en la sesión). Ver "Pendiente".
