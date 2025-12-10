// services/track.service.ts
import { internalAuthService } from "./internal-auth.service";
import { env } from "./env.service";

class TrackService {

  async track(event: string, data: any = {}) {
    try {
      const token = internalAuthService.token;

      if (!token) {
        console.warn("❗ Track skipped: no internal token");
        return;
      }

      const payload = {
        event,
        timestamp: Date.now(),
        path: location.pathname,
        referrer: document.referrer,
        ua: navigator.userAgent,
        lang: navigator.language,
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
        viewport: {
          w: window.innerWidth,
          h: window.innerHeight
        },
        screen: {
          w: screen.width,
          h: screen.height,
          colorDepth: screen.colorDepth
        },
        device: {
          memory: navigator.deviceMemory ?? null,
          cores: navigator.hardwareConcurrency ?? null,
          platform: navigator.platform
        },
        connection: navigator.connection ? {
          type: navigator.connection.effectiveType,
          downlink: navigator.connection.downlink
        } : null,
        ...data
      };

      // fire-and-forget
      fetch(`${env.API_BASE_URL}/track`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }).catch(err => console.warn("Track error:", err));

    } catch (err) {
      console.warn("Track exception:", err);
    }
  }
}

export const trackService = new TrackService();
