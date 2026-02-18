import { env } from "./env.service";

export class AuthService {
  private USER_TOKEN = "mapachedev_visit_token";

  setUserToken(token: string) {
    localStorage.setItem(this.USER_TOKEN, token);
  }

  getUserToken(): string | null {
    return localStorage.getItem(this.USER_TOKEN);
  }

  clearUserToken() {
    localStorage.removeItem(this.USER_TOKEN);
  }

  isUserLogged() {
    return !!this.getUserToken();
  }

  async validateUserToken(): Promise<boolean> {
    const token = this.getUserToken();
    if (!token) return false;

    try {
      const res = await fetch(`${env.API_BASE_URL}/auth/validate`, {
        headers: { Authorization: "Bearer " + token }
      });
      const data = await res.json();
      return data.ok;
    } catch (err) {
      return false;
    }
  }
}

export const authService = new AuthService();
