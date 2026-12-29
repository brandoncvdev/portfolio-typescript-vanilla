import { AppNavigator } from './core/app-navigator';
import { Routes } from './core/routes';
import { GlobalTooltip } from './core/tooltip';
import { internalAuthService } from "./core/services/internal-auth.service";
import { initThemeToggle } from './core/theme-toggle';
import { initPortfolioButton } from './core/portfolio-button';

initThemeToggle();
initPortfolioButton();
const viewport = document.getElementById('viewport')!;
const root = document.getElementById('app')!;

internalAuthService.login(); // 🔥 Ejecutar al iniciar la app

new GlobalTooltip();
new AppNavigator(viewport, root, Routes);
