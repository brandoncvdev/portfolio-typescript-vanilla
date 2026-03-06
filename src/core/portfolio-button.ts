import { trackService } from "./services/track.service";

const BUTTON_ID = 'portfolio-button';

const getPortfolioIcon = (): string => `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <rect x="2" y="6" width="20" height="14" rx="2" />
    <path d="M16 12a4 4 0 0 1-8 0" />
  </svg>
`;

const getHomeIcon = (): string => `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
    <path d="M10 21v-6h4v6" />
  </svg>
`;

const getCurrentPath = (): string => {
  return window.location.pathname.replace(/^\//, '');
};

const isPortfolioRoute = (): boolean => getCurrentPath().startsWith('portfolio');

const updateButtonState = (btn: HTMLButtonElement): void => {
  const onPortfolio = isPortfolioRoute();
  btn.innerHTML = onPortfolio ? getHomeIcon() : getPortfolioIcon();
  btn.setAttribute('aria-label', onPortfolio ? 'Ir al inicio' : 'Ir al portafolio');
  btn.setAttribute('title', onPortfolio ? 'Ir al inicio' : 'Ir al portafolio');
};

const createButton = (): HTMLButtonElement => {
  const btn = document.createElement('button');
  btn.id = BUTTON_ID;
  btn.className = 'portfolio-button';
  updateButtonState(btn);
  return btn;
};

export const initPortfolioButton = (): void => {
  if (document.getElementById(BUTTON_ID)) return;

  const btn = createButton();
  document.body.appendChild(btn);

  btn.addEventListener('click', () => {
    const onPortfolio = isPortfolioRoute();
    const target = onPortfolio ? 'home' : 'portfolio';

    trackService.track('click', {
      category: 'mapachedev',
      section: 'global',
      element: onPortfolio ? 'home_button' : 'portfolio_button',
      label: onPortfolio ? 'go_to_home' : 'go_to_portfolio',
      source: 'nav'
    });

    window.location.href = `/${target}`;
  });
};
