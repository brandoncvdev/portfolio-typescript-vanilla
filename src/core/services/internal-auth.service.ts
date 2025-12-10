import { env } from "./env.service";

class InternalAuthService {
  private ADMIN_TOKEN = "mapache_admin_token";

  get token() {
    return localStorage.getItem(this.ADMIN_TOKEN);
  }

  set token(v: string | null) {
    if (v) localStorage.setItem(this.ADMIN_TOKEN, v);
    else localStorage.removeItem(this.ADMIN_TOKEN);
  }

  async login() {
    try {
      const res = await fetch(`${env.API_BASE_URL}/internal/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: env.VITE_TRACK_USER,
          password: env.VITE_TRACK_PASS
        })
      });

      if (!res.ok) throw new Error("internal login failed");

      const data = await res.json();
      this.token = data.token;
      console.log("🔐 Internal token obtenido");
    } catch (err) {
      console.warn("⚠️ Internal login failed:", err);
    }
  }
}

export const internalAuthService = new InternalAuthService();
