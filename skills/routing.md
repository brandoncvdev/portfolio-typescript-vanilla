# SKILL: Añadir rutas en Mapachito

Lee este archivo antes de modificar cualquier archivo de routing.

---

## Cómo funciona el router

El router es hash-based. Las URLs tienen el formato `/#/nombre-ruta`.
El archivo principal es `src/core/routes.ts`.
La navegación SPA se gestiona en `src/core/app-navigator.ts`.

---

## Paso 1 — Crear el componente de la nueva página

Crea el archivo en `src/pages/nueva-pagina/nueva-pagina.ts`.
Lee `skills/component.md` para el patrón correcto.

```ts
import { Component } from "mapachito";
import { trackService } from "../../core/services/track.service";

export class NuevaPaginaComponent extends Component {
  render() {
    this.setHTML(`
      <div class="nueva-pagina">
        <h1>Nueva Página</h1>
      </div>
    `);
  }

  onMount() {
    trackService.track('section_view', {
      category: 'mapachedev',
      section: 'nueva-pagina',
      source: 'initial_load'
    });
  }
}
```

---

## Paso 2 — Registrar la ruta en routes.ts

Abre `src/core/routes.ts` y añade la nueva ruta siguiendo el patrón existente:

```ts
import { NuevaPaginaComponent } from '../pages/nueva-pagina/nueva-pagina';

// Dentro del array o objeto de rutas:
{
  path: '/nueva-pagina',
  component: NuevaPaginaComponent,
  title: 'Título de la página — MapacheDev'
}
```

---

## Paso 3 — Añadir enlace de navegación (si aplica)

Si la página debe aparecer en la nav, añade el enlace en el componente de navegación.
El href debe usar el hash: `href="/#/nueva-pagina"`.

---

## Paso 4 — Guard (si la página requiere auth)

Si la ruta necesita protección de acceso, aplica el guard existente en
`src/core/guard/portfolio.ts`. No crees guards nuevos sin entender el flujo de auth completo.

---

## Rutas existentes (no modificar sin necesidad)

| Hash | Componente | Guard |
|---|---|---|
| `/home` | HomeComponent | No |
| `/portfolio` | PortfolioComponent | Sí |
| `/privacy` | PrivacyComponent | No |
| `/terms` | TermsComponent | No |

---

## Checklist

- [ ] El componente nuevo extiende `Component` y sigue el patrón de `skills/component.md`
- [ ] La ruta está registrada en `routes.ts`
- [ ] El título de la página está definido en la ruta
- [ ] El tracking de `section_view` está en `onMount()`
- [ ] Si tiene guard, está aplicado correctamente
