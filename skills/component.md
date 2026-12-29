# SKILL: Crear un componente en Mapachito
Lee este archivo completo antes de escribir cualquier código.
---
## El patrón de componente en este proyecto
Todo componente extiende `Component` de mapachito y tiene exactamente dos métodos:
`render()` para el HTML y `onMount()` para la lógica. Sin excepciones.
---
## Paso 1 — Estructura base
```ts
import { Component } from "mapachito";
import { trackService } from "../../core/services/track.service";
export class MiComponent extends Component {
  render() {
    this.setHTML(`
      <div class="mi-seccion">
        <!-- HTML aquí, nada más -->
      </div>
    `);
  }
  onMount() {
    // 1. Tracking (siempre primero)
    trackService.track('section_view', {
      category: 'mapachedev',
      section: 'mi-seccion',
      source: 'initial_load'
    });
    // 2. Selectores con this.el, nunca document
    const btn = this.el.querySelector<HTMLButtonElement>('#mi-btn');
    // 3. Eventos con optional chaining
    btn?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'mi-seccion',
        element: 'mi-btn',
        label: 'descripcion',
        source: 'hero'
      });
      // lógica del click
    });
  }
}
```
---
## Paso 2 — Reglas del HTML en render()
El HTML va dentro de `setHTML()` como template literal.
Usa IDs para los elementos que necesiten eventos. Usa clases para estilos.
```ts
render() {
  this.setHTML(`
    <div class="seccion">
      <section class="seccion__hero">
        <h1 class="seccion__titulo">Título principal</h1>
        <p class="seccion__subtitulo">Subtítulo descriptivo</p>
        <div class="seccion__cta">
          <button class="btn btn--primary" id="cta-principal">Acción principal</button>
          <button class="btn btn--secondary" id="cta-secundario">Acción secundaria</button>
        </div>
      </section>
      <section class="seccion__grid">
        <div class="card">...</div>
        <div class="card">...</div>
      </section>
    </div>
  `);
}
```
**Reglas:**
- IDs solo para event listeners (`#cta-principal`), no para estilos
- Clases en kebab-case con el nombre del componente como prefijo (`seccion__hero`)
- Sin lógica condicional compleja dentro del template — si es necesaria, extrae a una función auxiliar que retorne un string
---
## Paso 3 — Datos dinámicos en el template
Si el componente necesita renderizar datos, extrae una función auxiliar:
```ts
const renderCards = (items: Item[]): string =>
  items.map(item => `
    <div class="card" data-id="${item.id}">
      <h3 class="card__title">${item.title}</h3>
      <p class="card__desc">${item.description}</p>
    </div>
  `).join('');

export class MiComponent extends Component {
  render() {
    this.setHTML(`
      <div class="mi-seccion">
        <div class="mi-seccion__grid">
          ${renderCards(DATA)}
        </div>
      </div>
    `);
  }
}
```
Para acceder al ID en los eventos usa `dataset`:
```ts
const cards = this.el.querySelectorAll<HTMLElement>('.card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    const id = card.dataset.id;
    // lógica
  });
});
```
---
## Paso 4 — Crear el archivo CSS del componente
Crea `src/styles/components/mi-seccion.css`:
```css
/* =========================================
   MI SECCION
   ========================================= */
.mi-seccion {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
}
.mi-seccion__hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-lg);
  padding: var(--space-2xl) var(--space-md);
}
.mi-seccion__titulo {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  line-height: 1.1;
}
.mi-seccion__subtitulo {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
}
/* Responsive */
@media (max-width: 768px) {
  .mi-seccion__titulo {
    font-size: var(--font-size-2xl);
  }
}
```
**Reglas de CSS:**
- Solo variables CSS (`var(--...)`), nunca valores hardcodeados
- Mobile-first: el CSS base es mobile, los media queries añaden breakpoints mayores
- Prefijo del componente en todas las clases hijas
- Sin `!important`
---
## Paso 5 — Registrar el CSS
Añade la importación en `src/styles/index.css` dentro del bloque de componentes:
```css
/* Components */
@import './components/chips.css';
@import './components/card.css';
/* ... */
@import './components/mi-seccion.css'; /* ← aquí */
```
---
## Paso 6 — Registrar la ruta (si es una página nueva)
Si el componente es una página nueva, añádela en `src/core/routes.ts`.
Lee `skills/routing.md` para el proceso completo.
---
## Convenciones TypeScript

- Usa **funciones de flecha** para todas las funciones auxiliares de módulo:
  ```ts
  // ✅ Correcto
  const getInitialTheme = (): 'dark' | 'light' => { ... }
  const renderCards = (items: Item[]): string => { ... }

  // ❌ Incorrecto
  function getInitialTheme(): 'dark' | 'light' { ... }
  function renderCards(items: Item[]): string { ... }
  ```
- **Excepción:** los métodos de clase `render()` y `onMount()` no usan flecha — son parte de la API de Mapachito y necesitan el `this` del prototipo para funcionar correctamente.
- Sin `any`. Si el tipo no está claro, usa `unknown` y narrowing, o define una interfaz.
- Optional chaining siempre en selectores del DOM: `this.el.querySelector('#btn')?.addEventListener(...)`.

---
## Checklist antes de terminar
- [ ] La clase extiende `Component` de mapachito
- [ ] `render()` solo contiene `this.setHTML(...)` sin lógica
- [ ] `onMount()` usa `this.el.querySelector` (no `document.querySelector`)
- [ ] El tracking de `section_view` está en la primera línea de `onMount()`
- [ ] Los event listeners usan optional chaining (`btn?.addEventListener`)
- [ ] Las funciones auxiliares son funciones de flecha
- [ ] El CSS usa solo variables de `variables.css`
- [ ] El CSS está importado en `styles/index.css`
- [ ] El CSS es mobile-first