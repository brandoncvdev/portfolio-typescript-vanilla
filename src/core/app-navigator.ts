import { Router } from 'mapachito';

export class AppNavigator {
  private router: Router;

  constructor(nav: HTMLElement, root: HTMLElement, routes: any[]) {
    this.router = new Router({
      root,
      routes,
      defaultRoute: 'home',
      onRouteChange: (path) => this.onRouteChange(path),
    });

    // googleAuthService.handleGoogleCallback();

    // this.router.setBeforeEach(async (path) => {
    //   if (path === "portfolio") {
    //     return await routeGuard.guardPortfolio();
    //   }

    //   return true;
    // });


    this.router.start();
  }

  private onRouteChange(path: string) {
  }
}
