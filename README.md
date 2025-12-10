# Portfolio — Vanilla TS + Vite + Embla + Motion One

Un starter minimalista para tu portfolio en SPA tipo slider, con rutas por hash.

## Stack
- Vite + TypeScript
- [Embla Carousel](https://www.embla-carousel.com/) — slider accesible y ligero
- [Motion One](https://motion.dev/) — micro-animaciones
- CSS moderno sin framework (variables, grids)

## Scripts
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Estructura
```
src/
  sections/        # templates por sección
  router.ts        # rutas/hash
  main.ts          # bootstrap, Embla y a11y
  styles.css       # estilos base
index.html         # layout base con header/nav/footer
```

## Notas
- El routing usa `#/home`, `#/about`, `#/projects`, `#/contact`.
- Accesibilidad: gestión de foco en cada slide y `aria-current` en nav.
- Puedes reemplazar Formspree por tu backend/email service.
- Si deseas blog/SSR, considera migrar a Astro manteniendo este slider como island.

---
© Brandon Castillo
