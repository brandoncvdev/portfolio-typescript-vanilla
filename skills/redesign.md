# SKILL: Rediseño Visual — MapacheDev 2025

Lee este archivo antes de tocar cualquier color, fuente, layout o animación.
Este es el documento de decisiones del rediseño activo del proyecto.

---

## Objetivos del rediseño

1. **Dark y light mode** nativos, con toggle persistente
2. **Sistema tipográfico consistente** — fuentes homogéneas en todas las páginas
3. **Paleta nueva y vibrante** — más expresiva que el negro puro actual
4. **Animaciones de calidad** — sutiles, con propósito, no decorativas
5. **Responsive sólido** — mobile-first, sin quiebres visuales
6. **Minimalismo moderno** — menos es más, espacio en blanco generoso

---

## Nueva paleta de colores

### Concepto: "Neon Depth"
Fondos profundos (no negro puro) con acentos eléctricos de alta vibración.
El negro puro (#000) se reemplaza por un azul muy oscuro para dar más carácter.

```css
:root, .dark {
  /* Fondos */
  --color-bg:              #080b14;   /* Azul muy oscuro, no negro puro */
  --color-surface:         #0f1629;   /* Cards y contenedores */
  --color-surface-hover:   #162040;   /* Hover de superficies */
  --color-border:          #1e2d4a;   /* Bordes sutiles */
  --color-border-accent:   #2a3f6f;   /* Bordes con más presencia */

  /* Marca — Eléctrico */
  --color-primary:         #4f7cff;   /* Azul eléctrico (reemplaza el púrpura) */
  --color-primary-hover:   #6b93ff;
  --color-primary-glow:    rgba(79, 124, 255, 0.25);
  --color-secondary:       #00e5b0;   /* Verde más brillante (evolución del actual) */
  --color-secondary-hover: #00ffca;
  --color-secondary-glow:  rgba(0, 229, 176, 0.20);

  /* Texto */
  --color-text-primary:    #e8edf8;   /* Blanco cálido, no puro */
  --color-text-secondary:  #8b9ab8;   /* Gris azulado */
  --color-text-muted:      #4a5a7a;   /* Muy tenue */

  /* Estados */
  --color-error:           #ff4d6d;
  --color-success:         #00e5b0;   /* Mismo que secondary */
  --color-warning:         #ffb347;
}

.light {
  /* Fondos */
  --color-bg:              #f4f6fc;   /* Blanco azulado, no puro */
  --color-surface:         #ffffff;
  --color-surface-hover:   #eef1fa;
  --color-border:          #dde3f0;
  --color-border-accent:   #c4cfe8;

  /* Marca — mismos acentos, se ven bien en claro también */
  --color-primary:         #3d6be8;   /* Azul ligeramente más oscuro en light */
  --color-primary-hover:   #2d5bd4;
  --color-primary-glow:    rgba(61, 107, 232, 0.15);
  --color-secondary:       #00b890;   /* Verde más oscuro en light */
  --color-secondary-hover: #009e7a;
  --color-secondary-glow:  rgba(0, 184, 144, 0.15);

  /* Texto */
  --color-text-primary:    #0d1530;   /* Azul muy oscuro */
  --color-text-secondary:  #4a5a7a;
  --color-text-muted:      #8b9ab8;

  /* Estados */
  --color-error:           #d63651;
  --color-success:         #00b890;
  --color-warning:         #e09030;
}
```

---

## Sistema tipográfico

### Fuentes seleccionadas
Importar desde Google Fonts en el `index.html` o `global.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
```

```css
--font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-family-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

**Por qué Inter:** es la fuente estándar de las UIs técnicas modernas (Linear, Vercel, Raycast). Neutral, legible, profesional. Funciona perfecto en dark y light mode.

**Por qué JetBrains Mono:** para elementos de código, badges de tecnología, y detalles técnicos. Añade credibilidad al perfil de desarrollador.

### Escala tipográfica
```css
--font-size-xs:   0.75rem;    /* 12px */
--font-size-sm:   0.875rem;   /* 14px */
--font-size-base: 1rem;       /* 16px */
--font-size-lg:   1.125rem;   /* 18px */
--font-size-xl:   1.25rem;    /* 20px */
--font-size-2xl:  1.5rem;     /* 24px */
--font-size-3xl:  1.875rem;   /* 30px */
--font-size-4xl:  2.25rem;    /* 36px */
--font-size-5xl:  3rem;       /* 48px */
--font-size-6xl:  3.75rem;    /* 60px — solo para el hero principal */
```

### Jerarquía tipográfica estándar
```
Hero H1:     font-size-5xl / font-size-6xl, bold, line-height-tight (1.05)
H1 página:   font-size-4xl, bold, line-height-tight (1.1)
H2 sección:  font-size-2xl / font-size-3xl, semibold, line-height-tight
H3 card:     font-size-xl, semibold
Body:        font-size-base, normal, line-height-base (1.6)
Caption:     font-size-sm, normal, color-text-secondary
Label/Badge: font-size-xs, medium, font-family-mono
```

---

## Principios visuales del rediseño

### Espacio generoso
El diseño actual está muy comprimido. El rediseño usa padding y gaps más grandes:
- Secciones: `padding: var(--space-4xl) var(--space-xl)` en desktop
- Entre secciones: `gap: var(--space-3xl)` mínimo
- Cards: `padding: var(--space-lg) var(--space-xl)`

### Cards con depth
Las cards tienen fondo sutil, borde visible y glow en hover:
```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: border-color var(--transition-base),
              box-shadow var(--transition-base),
              transform var(--transition-base);
}

.card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 1px var(--color-primary),
              0 8px 32px var(--color-primary-glow);
  transform: translateY(-2px);
}
```

### Botones con personalidad
```css
/* Primario */
.btn--primary {
  background: var(--color-primary);
  color: #fff;
  border: none;
  padding: var(--space-sm) var(--space-xl);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-semibold);
  transition: background var(--transition-fast),
              box-shadow var(--transition-fast),
              transform var(--transition-fast);
}
.btn--primary:hover {
  background: var(--color-primary-hover);
  box-shadow: 0 4px 20px var(--color-primary-glow);
  transform: translateY(-1px);
}

/* Secundario — ghost */
.btn--secondary {
  background: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-accent);
  padding: var(--space-sm) var(--space-xl);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-medium);
  transition: border-color var(--transition-fast),
              background var(--transition-fast);
}
.btn--secondary:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-glow);
}
```

---

## Animaciones con Motion One

Las animaciones deben sentirse rápidas y naturales. No dramáticas.

### Patrón de entrada de sección (en onMount)
```ts
import { animate, stagger } from "motion";

onMount() {
  // Fade + slide up del hero
  animate(
    this.el.querySelector('.hero__content'),
    { opacity: [0, 1], y: [24, 0] },
    { duration: 0.5, easing: [0.25, 0.1, 0.25, 1] }
  );

  // Cards en stagger
  animate(
    this.el.querySelectorAll('.card'),
    { opacity: [0, 1], y: [16, 0] },
    { duration: 0.4, delay: stagger(0.08), easing: 'ease-out' }
  );
}
```

### Reglas de animación
- Duración máxima de entrada: 600ms
- Stagger entre items: 60–100ms
- Easing: `ease-out` para entradas, `ease-in-out` para transiciones de estado
- Nunca animes `width`, `height`, o `margin` (usa `transform` y `opacity`)
- Las animaciones de hover van en CSS, las de entrada en Motion One

---

## Toggle de tema (dark/light)

Implementación del toggle:

```ts
// En onMount del componente que tiene el toggle
const toggle = this.el.querySelector<HTMLButtonElement>('#theme-toggle');
toggle?.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.classList.contains('dark');
  html.classList.toggle('dark', !isDark);
  html.classList.toggle('light', isDark);
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Al montar la app (main.ts), restaurar el tema guardado
const savedTheme = localStorage.getItem('theme') ?? 'dark';
document.documentElement.classList.add(savedTheme);
```

---

## Orden de implementación del rediseño

Sigue este orden para no romper nada y poder validar en cada paso:

1. **`variables.css`** — Añadir nueva paleta con soporte dark/light
2. **`global.css`** — Actualizar fuentes (Inter) y estilos base del body
3. **`buttons.css`** — Rediseñar botones primario y secundario
4. **`card.css`** — Rediseñar cards con el nuevo sistema
5. **Toggle de tema** — Implementar en la navegación
6. **Home page** — Rediseñar sección por sección
7. **Portfolio** — Rediseñar projects, skills, about
8. **Animaciones** — Añadir animaciones de entrada con Motion One
9. **Responsive pass** — Revisión completa mobile → desktop

No saltes pasos. Valida en el navegador después de cada uno.
