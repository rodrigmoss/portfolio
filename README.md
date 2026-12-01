# Rodrigo Portillo · Portfolio

Personal site of Rodrigo Portillo, AI Product Owner and product builder in Barcelona.

**Live: [rodrigoportillo.vercel.app](https://rodrigoportillo.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/rodrigo-portillo-b22568b7) · [CV](cv.pdf)

<p>
  <img src="docs/screenshot.png" alt="Portfolio home page on desktop" width="72%">
  <img src="docs/screenshot-mobile.png" alt="Portfolio home page on mobile" width="24%">
</p>

## The idea

The site reads like a product board. Every role and project is a ticket, and its state is shown by colour and a five-segment line that fills up: Inbox → Ready → In progress → In review → Done. Active work comes first; finished work is a compact log, and the full detail lives in the CV.

## How it's built

- Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.
- The roadmap Gantt is drawn in JavaScript from a single data array; the "now" line and the end of the axis are computed from today's date, so nothing goes stale.
- Colour lives only in CSS: each state sets two tokens through a `data-s` attribute, shared by the ticket bars and the Gantt.
- Responsive at 900 px and 620 px, checked on desktop and iPhone with Playwright before every change.
- Deployed on Vercel, with a preview URL for every pull request.
- Built with Claude Code. [`CLAUDE.md`](CLAUDE.md) holds the working rules for the agent, and [`docs/BITACORA.md`](docs/BITACORA.md) is the decision log.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
