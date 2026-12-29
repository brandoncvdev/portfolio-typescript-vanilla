# SKILL: Tracking con trackService

Lee este archivo antes de añadir cualquier evento de analytics al proyecto.

---

## ¿Qué es trackService?

Un sistema de analytics custom que envía eventos a un endpoint de Retool.
Vive en `src/core/services/track.service.ts`.

La consistencia en los nombres de eventos es crítica — datos mal nombrados
son inútiles en el dashboard. Sigue este skill sin excepción.

---

## Estructura de un evento

```ts
trackService.track(eventType, payload);
```

`eventType` es un string corto que describe la acción.
`payload` es un objeto con contexto del evento.

---

## Event types disponibles

| Type | Cuándo usarlo |
|---|---|
| `'section_view'` | El usuario llega a una sección o página |
| `'click'` | Click en un CTA, botón o enlace externo |
| `'open'` | Apertura de modal, drawer o panel |
| `'copy'` | El usuario copia algo al portapapeles |
| `'scroll'` | Hitos de scroll (50%, 90%) |
| `'download'` | Descarga de archivo |

---

## Campos del payload

### Campos obligatorios

```ts
{
  category: 'mapachedev' | 'portfolio',  // contexto general
  section:  string,                       // sección específica
}
```

### Campos opcionales según el tipo

```ts
{
  element:     string,   // ID o nombre del elemento clickeado
  label:       string,   // descripción legible de la acción
  source:      string,   // origen dentro de la sección ('hero', 'footer', 'nav')
  destination: string,   // URL o nombre del destino externo
  index:       number,   // índice numérico (ej: slide activo)
  screen:      string,   // pantalla padre si aplica
}
```

---

## Valores estándar de `category`

| Valor | Cuándo |
|---|---|
| `'mapachedev'` | Páginas de consultoría: home, privacy, terms |
| `'portfolio'` | Secciones dentro del carousel del portfolio |

---

## Valores estándar de `section`

| Sección | Valor |
|---|---|
| Landing home | `'home-mapachedev'` |
| Privacidad | `'privacy'` |
| Términos | `'terms'` |
| Home del portfolio | `'home'` |
| About me | `'about'` |
| Skills | `'skills'` |
| Proyectos | `'projects'` |

---

## Patrones por tipo de evento

### section_view — siempre en onMount(), siempre primero

```ts
onMount() {
  trackService.track('section_view', {
    category: 'mapachedev',   // o 'portfolio'
    section:  'nombre-seccion',
    source:   'initial_load'
  });
  // resto de la lógica
}
```

### click — en event listeners

```ts
btn?.addEventListener('click', () => {
  trackService.track('click', {
    category: 'portfolio',
    section:  'home',
    element:  'calendly_cta',
    label:    'book_consultation',
    source:   'hero'            // 'hero' | 'footer' | 'nav' | 'card'
  });
});
```

### open — al abrir modales o paneles

```ts
trackService.track('open', {
  category: 'portfolio',
  section:  'projects',
  element:  'project_modal',
  label:    p.name             // nombre del proyecto
});
```

### copy — al copiar al portapapeles

```ts
trackService.track('copy', {
  category: 'portfolio',
  section:  'home',
  element:  'contact_email',
  label:    'email'
});
```

### scroll — hitos de scroll (50% y 90%)

```ts
let half   = false;
let almost = false;

window.addEventListener('scroll', () => {
  const ratio = window.scrollY / (document.body.scrollHeight - window.innerHeight);

  if (!half && ratio > 0.5) {
    half = true;
    trackService.track('scroll', {
      category: 'mapachedev',
      section:  'home-mapachedev',
      label:    'scroll_50'
    });
  }

  if (!almost && ratio > 0.9) {
    almost = true;
    trackService.track('scroll', {
      category: 'mapachedev',
      section:  'home-mapachedev',
      label:    'scroll_90'
    });
  }
});
```

### download — al descargar un archivo

```ts
trackService.track('download', {
  category: 'portfolio',
  section:  'home',
  element:  'cv_pdf',
  label:    'curriculum_2025'
});
```

---

## Reglas

- ❌ No inventes `eventType` nuevos — usa los de la tabla
- ❌ No uses espacios ni mayúsculas en los valores de `section` o `element`
- ❌ No trackees en `render()`, solo en `onMount()` o en event listeners
- ✅ `section_view` siempre es la primera línea de `onMount()`
- ✅ Los valores de `section` deben coincidir exactamente con los de la tabla
- ✅ Usa `snake_case` para todos los valores de string del payload

---

## Checklist antes de terminar

- [ ] `section_view` está en la primera línea de `onMount()`
- [ ] `category` es `'mapachedev'` o `'portfolio'` según corresponde
- [ ] `section` usa el valor estándar de la tabla
- [ ] Los clicks en CTAs tienen `element`, `label` y `source`
- [ ] Los eventos de apertura de modal tienen `label` con el nombre del item
- [ ] No hay `track()` dentro de `render()`