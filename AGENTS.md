# AGENTS.md — MapacheDev Portfolio

Lee este archivo **completo** antes de tocar cualquier archivo del proyecto.
Es la fuente de verdad. Si algo no está aquí, pregunta antes de asumir.

---

## ¿Qué es este proyecto?

Portfolio personal + landing de consultoría para **Brandon Castillo (MapacheDev)**.
SPA construida sobre **Mapachito**, un micro-framework vanilla TypeScript de 0 dependencias externas en core.

No uses React, Vue, ni ningún otro framework. Todo vive en Mapachito.

---

## Stack

| Capa | Herramienta |
|---|---|
| Lenguaje | TypeScript |
| Build | Vite |
| Framework | Mapachito (custom) |
| Animaciones | Motion One |
| Carousel | Embla Carousel |
| Gráficos | Konva.js |
| Estilos | CSS puro con variables (sin framework) |
| Auth | Google OAuth + internal token |
| Analytics | trackService → Retool endpoint |

---

## Cómo funciona Mapachito (CRÍTICO — lee esto primero)

Cada página extiende la clase `Component` de mapachito. El ciclo de vida tiene dos métodos:

### `render()` — Solo HTML, nada más

Se llama cuando la ruta activa cambia. Define el HTML con `this.setHTML()`.
**Prohibido poner lógica, eventos o side-effects aquí.**

```ts
render() {
  this.setHTML(`
    <div class="mi-pagina">
      <h1>Título</h1>
      <button id="mi-btn">Acción</button>
    </div>
  `);
}
```

### `onMount()` — Lógica post-render

Se llama automáticamente después de que el HTML ya está en el DOM.
Aquí van: event listeners, tracking, inicialización de librerías externas.
**Siempre usa `this.el.querySelector()`, nunca `document.querySelector()`.**

```ts
onMount() {
  // 1. Tracking de vista (siempre primero)
  trackService.track('section_view', {
    category: 'mapachedev',
    section: 'nombre-seccion',
    source: 'initial_load'
  });

  // 2. Event listeners
  const btn = this.el.querySelector<HTMLButtonElement>('#mi-btn');
  btn?.addEventListener('click', () => { /* lógica */ });
}
```

### Crear un componente nuevo

```ts
import { Component } from "mapachito";
import { trackService } from "../../core/services/track.service";

export class NuevoComponent extends Component {
  render() {
    this.setHTML(`...`);
  }
  onMount() {
    trackService.track('section_view', { ... });
    // eventos
  }
}
```

### Reglas absolutas de Mapachito

- ❌ Nunca `document.querySelector` — siempre `this.el.querySelector`
- ❌ Nunca event listeners dentro de `render()`
- ✅ `render()` = HTML puro como string dentro de `setHTML()`
- ✅ `onMount()` = toda la lógica, eventos y librerías

---

## Rutas del proyecto

| Hash | Componente | Descripción |
|---|---|---|
| `/home` | HomeComponent | Landing de consultoría |
| `/portfolio` | PortfolioComponent | Proyectos, Skills, About |
| `/privacy` | PrivacyComponent | Política de privacidad |
| `/terms` | TermsComponent | Términos de uso |

Rutas definidas en `src/core/routes.ts`.
Guard de acceso en `src/core/guard/portfolio.ts`.

---

## Estructura del proyecto

```
src/
├── core/
│   ├── app-navigator.ts       # Gestión de navegación SPA
│   ├── portfolio-nav.ts       # Nav interna del portfolio
│   ├── routes.ts              # Definición de rutas hash-based
│   ├── tooltip.ts             # Componente tooltip
│   ├── guard/portfolio.ts     # Guard de acceso al portfolio
│   └── services/
│       ├── auth.service.ts
│       ├── google-auth.service.ts
│       ├── internal-auth.service.ts
│       ├── track.service.ts   # Analytics custom
│       └── env.service.ts
├── pages/
│   ├── home/home.ts           # Landing consultoría (HomeComponent)
│   ├── privacy/               # PrivacyComponent, TermsComponent
│   └── portfolio/
│       ├── portafolio.ts      # Entry point — PortfolioComponent
│       ├── html/              # Funciones que retornan strings HTML
│       │   ├── home.ts
│       │   ├── about-me.ts
│       │   ├── skills.ts
│       │   ├── projects.ts
│       │   └── nav.ts
│       ├── projects/
│       │   └── data.ts        # Datos hardcodeados de proyectos
│       ├── skills/            # Visualización Konva
│       ├── effects/           # Efectos visuales de iconos
│       └── embla/             # Setup del carousel Embla
├── styles/
│   ├── base/
│   │   ├── reset.css          # NO modificar jamás
│   │   ├── variables.css      # Fuente de verdad de tokens de diseño
│   │   ├── global.css
│   │   └── utilities.css
│   ├── components/            # Un archivo CSS por componente
│   ├── layout/                # Estructuras de página
│   └── animations/
└── assets/
    ├── icons/
    └── projects/
```

---

## Sistema de diseño

### Estado actual (en rediseño)
```css
--color-primary: #6c63ff;   /* Púrpura */
--color-accent:  #00d4a1;   /* Verde */
--color-bg:      #000000;   /* Fondo negro */
```

> ⚠️ El proyecto está en proceso de rediseño visual activo.
> Lee `skills/redesign.md` antes de tocar cualquier color, fuente o layout.
> El rediseño incluye: nueva paleta, sistema tipográfico, dark/light mode, y animaciones.

---

## Analytics — trackService

Patrón obligatorio en cada componente:

```ts
// Vista de sección (en onMount, siempre primero)
trackService.track('section_view', {
  category: 'mapachedev',
  section: 'nombre-seccion',
  source: 'initial_load'
});

// Click en CTA
trackService.track('click', {
  category: 'mapachedev',
  section: 'nombre-seccion',
  element: 'id_elemento',
  label: 'descripcion_accion',
  source: 'hero' | 'footer' | 'nav'
});
```

---

## Skills — léelos según la tarea

| Tarea | Skill |
|---|---|
| Crear un componente | `skills/component.md` |
| Modificar estilos CSS | `skills/styles.md` |
| Añadir una ruta | `skills/routing.md` |
| Trabajar en el rediseño | `skills/redesign.md` |
| Añadir tracking          | `skills/tracking.md`   |
| Añadir animaciones       | `skills/animation.md`  |

---

## Prohibiciones absolutas

- ❌ Instalar frameworks de UI (React, Vue, Svelte)
- ❌ `document.querySelector` dentro de componentes
- ❌ Lógica o eventos dentro de `render()`
- ❌ Valores CSS hardcodeados (hex, px sin variable)
- ❌ Estilos inline en TS/HTML
- ❌ Modificar `reset.css`
- ❌ Modificar `core/services/` sin entender el flujo de auth

---

## Comandos

```bash
npm run dev       # Desarrollo local
npm run build     # Build de producción
npm run preview   # Preview del build
```
