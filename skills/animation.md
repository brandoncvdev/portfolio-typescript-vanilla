# SKILL: Animaciones en MapacheDev

Lee este archivo antes de añadir cualquier animación al proyecto.

---

## Dos sistemas, dos propósitos

Este proyecto usa dos sistemas de animación con responsabilidades distintas:

| Sistema | Cuándo usarlo |
|---|---|
| **Motion One** | Animaciones de entrada del DOM — slides, cards, secciones |
| **Konva `.to()`** | Animaciones dentro del canvas de skills únicamente |
| **CSS transitions** | Hover, focus, estados interactivos de componentes |

**Nunca mezcles los sistemas** — no uses Motion One dentro del canvas de Konva
ni Konva fuera de la sección de skills.

---

## Motion One — Animaciones del DOM

### Import

```ts
import { animate, stagger } from '@motionone/dom';
```

### Parámetros estándar del proyecto

```ts
// Duración base de entrada
duration: 0.4       // 400ms — elementos individuales
duration: 0.5       // 500ms — secciones completas

// Easing
easing: 'ease-out'                      // entradas
easing: [0.25, 0.1, 0.25, 1]           // entradas con personalidad
easing: 'ease-in-out'                   // transiciones de estado

// Stagger entre items
delay: stagger(0.05)   // 50ms — listas cortas (cards, chips)
delay: stagger(0.08)   // 80ms — listas medias
delay: stagger(0.10)   // 100ms — máximo recomendado
```

### Patrón de entrada de sección (en onMount)

```ts
import { animate, stagger } from '@motionone/dom';

onMount() {
  // 1. Hero / título principal — fade + slide
  animate(
    this.el.querySelector('.seccion__hero'),
    { opacity: [0, 1], y: [24, 0] },
    { duration: 0.5, easing: [0.25, 0.1, 0.25, 1] }
  );

  // 2. Grid de cards — stagger
  animate(
    this.el.querySelectorAll('.card'),
    { opacity: [0, 1], y: [16, 0] },
    { duration: 0.4, delay: stagger(0.05), easing: 'ease-out' }
  );

  // 3. Chips / tags — stagger rápido
  animate(
    this.el.querySelectorAll('.chip'),
    { opacity: [0, 1], y: [8, 0] },
    { duration: 0.3, delay: stagger(0.03), easing: 'ease-out' }
  );
}
```

### Patrón de animación al cambiar slide (en PortfolioComponent)

```ts
private animateSlide(index: number) {
  const slides = this.embla.instance?.slideNodes?.();
  const current = slides?.[index];
  if (!current?.isConnected) return;

  const animItems = current.querySelectorAll('.card, .chip, .btn, .skill-card');
  if (!animItems.length) return;

  animate(
    animItems,
    { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0)'] },
    { duration: 0.4, delay: stagger(0.05) }
  );
}
```

### Propiedades que SÍ puedes animar

```ts
opacity, y, x, scale, rotate   // ✅ usan transform internamente
```

### Propiedades que NUNCA debes animar

```ts
width, height, margin, padding, top, left  // ❌ fuerzan reflow
```

---

## CSS Transitions — Estados interactivos

Para hover, focus y estados de UI usa siempre CSS, nunca Motion One.

```css
/* Patrón estándar para cualquier elemento interactivo */
.elemento {
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    border-color var(--transition-base);
}

.elemento:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px var(--color-primary-glow);
  border-color: var(--color-primary);
}

.elemento:active {
  transform: translateY(0);
}
```

### Variables de transición disponibles

```css
--transition-fast:   150ms ease   /* hover, focus */
--transition-base:   250ms ease   /* cambios de estado */
--transition-slow:   400ms ease   /* modales, overlays */
```

---

## Konva `.to()` — Animaciones del canvas

Solo dentro de `skill-engine-konva.ts`. No uses Motion One en el canvas.

### Parámetros estándar

```ts
// Hover sobre nodo
node.to({
  scaleX:   1.12,
  scaleY:   1.12,
  shadowBlur: 26,
  duration: 0.12    // rápido — feedback inmediato
});

// Activación de nodo (click)
node.to({
  scaleX:      1.26,
  scaleY:      1.26,
  shadowBlur:  45,
  shadowOpacity: 1,
  duration:    0.22
});

// Reset de nodo
node.to({
  scaleX:      1,
  scaleY:      1,
  shadowBlur:  16,
  shadowOpacity: 0.45,
  duration:    0.22
});
```

---

## Reglas generales

- ❌ No animes en `render()` — siempre en `onMount()` o en event listeners
- ❌ No uses `setTimeout` para retrasar animaciones salvo casos justificados
- ❌ No animes `width`, `height`, `margin`, `padding` — usa `transform`
- ❌ No uses `@keyframes` para entradas de componentes — usa Motion One
- ✅ `@keyframes` solo para animaciones en loop (pulse, spin, float)
- ✅ Verifica que el elemento esté conectado al DOM antes de animar (`isConnected`)
- ✅ El stagger máximo entre items es 100ms — más tiempo se siente lento

---

## Checklist antes de terminar

- [ ] Usé Motion One para entradas del DOM, no CSS keyframes
- [ ] Usé CSS transitions para estados hover/focus, no Motion One
- [ ] No animé `width`, `height`, `margin` ni `padding`
- [ ] La animación va en `onMount()`, no en `render()`
- [ ] El stagger no supera `0.10` (100ms)
- [ ] Verifiqué `isConnected` antes de animar elementos del carousel