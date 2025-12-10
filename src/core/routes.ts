import { RouteConfig } from 'mapachito';
import { PortfolioComponent } from '../pages/portfolio/portafolio';
import { HomeComponent } from '../pages/home/home';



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
  }
];
