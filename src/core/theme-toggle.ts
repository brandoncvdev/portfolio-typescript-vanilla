/**
 * Theme Toggle — Corner Badge
 * Componente autónomo. Se monta una sola vez desde main.ts.
 * No depende de Mapachito ni de ningún componente de página.
 */

const STORAGE_KEY = 'mapachedev-theme';

const getInitialTheme = (): 'dark' | 'light' => {
  const saved = localStorage.getItem(STORAGE_KEY) as 'dark' | 'light' | null;
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const applyTheme = (theme: 'dark' | 'light'): void => {
  const html = document.documentElement;
  html.classList.remove('dark', 'light');
  html.classList.add(theme);
}

const createToggleButton = (): HTMLButtonElement => {
  const btn = document.createElement('button');
  btn.id = 'theme-toggle';
  btn.className = 'theme-toggle';
  btn.setAttribute('aria-label', 'Cambiar tema');
  btn.setAttribute('title', 'Cambiar tema');
  btn.innerHTML = getIcon(getInitialTheme());
  return btn;
}

const getIcon = (theme: 'dark' | 'light'): string => {
  if (theme === 'dark') {
    // Ícono de luna — tema actual es dark, click cambia a light
    return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>`;
  }
  // Ícono de sol — tema actual es light, click cambia a dark
  return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>`;
}

export const initThemeToggle = (): void => {
  // 1. Aplicar tema inicial antes de que el usuario vea nada
  const theme = getInitialTheme();
  applyTheme(theme);

  // 2. Montar el botón en el DOM
  const btn = createToggleButton();
  document.body.appendChild(btn);

  // 3. Manejar el click
  btn.addEventListener('click', () => {
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';

    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    btn.innerHTML = getIcon(next);

    // Pequeña animación de rotación vía clase
    btn.classList.add('theme-toggle--spinning');
    btn.addEventListener('animationend', () => {
      btn.classList.remove('theme-toggle--spinning');
    }, { once: true });
  });

  // 4. Escuchar cambios del sistema operativo (si el usuario no tiene preferencia guardada)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (localStorage.getItem(STORAGE_KEY)) return; // respeta la preferencia manual
    const next = e.matches ? 'dark' : 'light';
    applyTheme(next);
    btn.innerHTML = getIcon(next);
  });
}