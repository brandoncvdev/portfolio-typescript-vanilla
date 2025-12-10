import { authService } from "../services/auth.service";
import { googleAuthService } from "../services/google-auth.service";

export class PortfolioGuard {

  async guardPortfolio(): Promise<boolean> {
    const valid = await authService.validateUserToken();

    if (!valid) {
      // googleAuthService.redirectToGoogle();
      return false;
    }

    return true;
  }
}

export const routeGuard = new PortfolioGuard();
