# SKILL: Estilos CSS en MapacheDev

Lee este archivo completo antes de tocar cualquier CSS.

---

## Arquitectura de estilos

```
styles/
├── base/
│   ├── reset.css        # ← NO TOCAR JAMÁS
│   ├── variables.css    # ← Fuente de verdad de tokens
│   ├── global.css       # Estilos globales (body, tipografía base)
│   └── utilities.css    # Clases utilitarias reutilizables
├── components/          # Un archivo por componente visual
├── layout/              # Estructuras de página (nav, grid, landing)
└── animations/          # Keyframes y clases de animación
```

El orden en `styles/index.css` importa y no debe cambiar:
`base → components → layout → animations`

---

## Variables CSS disponibles

Consulta `variables.css` antes de escribir cualquier valor.
Si la variable no existe, **créala en `variables.css` primero**.

### Colores
```css
/* Marca */
--color-primary          /* Acento principal (púrpura/nuevo color del rediseño) */
--color-primary-hover    /* Estado hover del primario */
--color-secondary        /* Acento secundario (verde/nuevo) */

/* Fondos */
--color-bg               /* Fondo principal de la página */
--color-surface          /* Fondo de cards y contenedores */
--color-surface-hover    /* Estado hover de superficies */
--color-border           /* Bordes sutiles */

/* Texto */
--color-text-primary     /* Texto principal */
--color-text-secondary   /* Texto de apoyo, subtítulos */
--color-text-muted       /* Texto deshabilitado o de menor importancia */

/* Estados */
--color-error
--color-success
--color-warning
```

### Tipografía
```css
--font-family-base       /* Fuente principal */
--font-family-mono       /* Fuente monoespaciada (código) */

--font-size-xs           /* 12px */
--font-size-sm           /* 14px */
--font-size-base         /* 16px */
--font-size-lg           /* 18px */
--font-size-xl           /* 20px */
--font-size-2xl          /* 24px */
--font-size-3xl          /* 30px */
--font-size-4xl          /* 36px */
--font-size-5xl          /* 48px */

--font-weight-normal     /* 400 */
--font-weight-medium     /* 500 */
--font-weight-semibold   /* 600 */
--font-weight-bold       /* 700 */

--line-height-tight      /* 1.1 — headings */
--line-height-base       /* 1.5 — body text */
--line-height-relaxed    /* 1.75 — legibilidad alta */
```

### Espaciado
```css
--space-xs    /* 4px  */
--space-sm    /* 8px  */
--space-md    /* 16px */
--space-lg    /* 24px */
--space-xl    /* 32px */
--space-2xl   /* 48px */
--space-3xl   /* 64px */
--space-4xl   /* 96px */
```

### Bordes y radios
```css
--radius-sm     /* 4px  */
--radius-md     /* 8px  */
--radius-lg     /* 16px */
--radius-xl     /* 24px */
--radius-full   /* 9999px — píldoras */

--border-width  /* 1px */
```

### Sombras
```css
--shadow-sm
--shadow-md
--shadow-lg
--shadow-glow   /* Sombra de acento con color primario */
```

### Transiciones
```css
--transition-fast    /* 150ms ease */
--transition-base    /* 250ms ease */
--transition-slow    /* 400ms ease */
--transition-spring  /* cubic-bezier para animaciones con personalidad */
```

### Dark / Light mode
El tema se gestiona con la clase `.dark` o `.light` en el elemento `<html>`.
Las variables de color se redefinen dentro de cada selector de tema:

```css
/* En variables.css */
:root, .dark {
  --color-bg: #0a0a0f;
  --color-text-primary: #f0f0f5;
  /* ... */
}

.light {
  --color-bg: #f8f8fc;
  --color-text-primary: #0a0a0f;
  /* ... */
}
```

Nunca hardcodees colores para un tema. Usa las variables y funcionará en ambos.

---

## Reglas de escritura

### 1. Solo variables, nunca valores literales
```css
/* ✅ Correcto */
color: var(--color-text-primary);
padding: var(--space-md) var(--space-lg);
border-radius: var(--radius-md);
transition: all var(--transition-base);

/* ❌ Incorrecto */
color: #f0f0f5;
padding: 16px 24px;
border-radius: 8px;
```

### 2. Mobile-first
El CSS base es para mobile. Los breakpoints añaden complejidad hacia arriba:
```css
/* Base: mobile (< 768px) */
.grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

/* Tablet */
@media (min-width: 768px) {
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

Breakpoints estándar del proyecto:
- Mobile: base (sin media query)
- Tablet: `min-width: 768px`
- Desktop: `min-width: 1024px`
- Wide: `min-width: 1280px`

### 3. Nomenclatura de clases
Kebab-case con el nombre del componente como prefijo:
```css
/* Componente raíz */
.hero { }

/* Elementos hijos */
.hero__content { }
.hero__title { }
.hero__subtitle { }
.hero__cta { }

/* Modificadores de estado */
.btn--primary { }
.btn--secondary { }
.card--active { }
```

### 4. Comentarios de sección
Cada archivo CSS debe empezar con un comentario de título:
```css
/* =========================================
   HERO SECTION
   ========================================= */
```

---

## Animaciones

Las animaciones de entrada usan Motion One. El CSS define solo keyframes estáticos.
Para animaciones de interacción (hover, focus), usa CSS puro:

```css
.btn {
  transition: transform var(--transition-fast),
              box-shadow var(--transition-fast),
              background-color var(--transition-base);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.btn:active {
  transform: translateY(0);
}
```

Para animaciones de entrada al hacer scroll o al montar el componente, usa Motion One en `onMount()`.

---

## Checklist antes de terminar

- [ ] Todas las propiedades usan `var(--...)` sin excepción
- [ ] El CSS es mobile-first
- [ ] El componente funciona correctamente en dark y light mode
- [ ] El archivo nuevo está importado en `styles/index.css`
- [ ] No hay `!important` sin comentario que lo justifique
- [ ] Las transiciones usan las variables de `--transition-*`
