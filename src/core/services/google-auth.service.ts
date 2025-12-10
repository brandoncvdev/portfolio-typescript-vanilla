import { authService } from "./auth.service";
import { env } from "./env.service";

export class GoogleAuthService {

  handleGoogleCallback() {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token");
    console.log('founded token: ', token);
    
    if (token) {
      authService.setUserToken(token);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.pathname);
    }
  }

  redirectToGoogle() {
    // window.location.href = "https://api.mapachedev.com/auth/google";
    window.location.href = `${env
      .API_BASE_URL}/auth/google`;
  }
}

export const googleAuthService = new GoogleAuthService();
