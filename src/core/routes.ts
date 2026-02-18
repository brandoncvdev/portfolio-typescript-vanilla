import { RouteConfig } from 'mapachito';
import { PortfolioComponent } from '../pages/portfolio/portafolio';
import { HomeComponent } from '../pages/home/home';
import { PrivacyComponent } from '../pages/privacy/privacy';
import { TermsComponent } from '../pages/privacy/terms';



export const Routes: RouteConfig[] = [
  {
    path: 'home',
    title: 'Inicio',
    component:  HomeComponent
  },
  {
    path: 'portfolio',
    title: 'Portafolio',
    component: PortfolioComponent
  },
  {
    path: 'privacy',
    title: 'Política de Privacidad',
    component: PrivacyComponent
  },
  {
    path: 'terms',
    title: 'Condiciones del Servicio',
    component: TermsComponent
  }
];
