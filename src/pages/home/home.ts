import { Component } from "mapachito";
import { trackService } from "../../core/services/track.service";

export class HomeComponent extends Component {
  render() {
  this.setHTML(`
    <div class="landing consulting">

      <!-- HERO -->
      <section class="hero">
        <div class="hero-content">
          <h1 class="title">Consultoría en Desarrollo & Arquitectura de Software</h1>
          <p class="subtitle">
            Soluciones técnicas a medida, diseñadas para escalar y mejorar tus resultados.
          </p>

          <div class="cta">
            <button class="btn primary" id="consultar">Agendar Diagnóstico</button>
            <button class="btn secondary" id="contactar">Enviar Mensaje</button>
          </div>
        </div>
      </section>

      <!-- VALUE PROPOSITION -->
      <section class="value">
        <h2>Transformo ideas en plataformas sólidas</h2>
        <p class="value-desc">
          Evaluación técnica, diseño de arquitectura y acompañamiento profesional
          para crear productos confiables, modernos y bien construidos.
        </p>
      </section>

      <!-- SERVICES -->
      <section class="services">
        <h2>Servicios</h2>

        <div class="service-grid">

          <div class="service-card">
            <h3>Diagnóstico Técnico</h3>
            <p>Analizo tu situación actual y te indico el camino más eficiente.</p>
          </div>

          <div class="service-card">
            <h3>Consultoría Especializada</h3>
            <p>Revisión de arquitectura, performance, escalabilidad y buenas prácticas.</p>
          </div>

          <div class="service-card">
            <h3>Diseño de Arquitectura</h3>
            <p>Soluciones robustas, modulares, multi-tenant y preparadas para crecer.</p>
          </div>

          <div class="service-card">
            <h3>DevOps & Infraestructura</h3>
            <p>Optimización de entornos, despliegues, CI/CD, Docker y servidores.</p>
          </div>

          <div class="service-card">
            <h3>Acompañamiento Mensual</h3>
            <p>Guía continua para equipos, founders o proyectos en desarrollo.</p>
          </div>

        </div>
      </section>

      <!-- CTA FINAL -->
      <section class="final-cta">
        <h2>¿Listo para avanzar tu proyecto?</h2>
        <p>Agenda una sesión inicial y definamos el mejor enfoque para tu caso.</p>
        <button class="btn primary large" id="cta-final">Agendar Diagnóstico</button>
      </section>

      <footer class="footer">
        <p>© 2025 MapacheDev · Consultoría Técnica</p>
        <nav class="legal-links">
          <a href="/privacy">Política de Privacidad</a>
          <span>·</span>
          <a href="/terms">Condiciones del Servicio</a>
        </nav>
      </footer>

    </div>
  `);
}


  onMount() {
    trackService.track('section_view', {
      category: 'mapachedev',
      section: 'home-mapachedev',
      source: 'initial_load'
    });

    const consultar = this.el.querySelector("#consultar");
    if (consultar) {
      consultar.addEventListener("click", () => {
        trackService.track('click', {
          category: 'mapachedev',
          section: 'home-mapachedev',
          element: 'calendly_cta',
          label: 'book_consultation',
          source: 'hero'
        });
        this.openCalendly();
      });
    }

    const contactar = this.el.querySelector("#contactar");
    if (contactar) {
      contactar.addEventListener("click", () => {
        trackService.track('click', {
          category: 'mapachedev',
          section: 'home-mapachedev',
          element: 'contact_email',
          label: 'send_email'
        });
        window.location.href = "mailto:hola@mapachedev.com";
      });
    }

    const finalCTA = this.el.querySelector("#cta-final");
    if (finalCTA) {
      finalCTA.addEventListener("click", () => {
        trackService.track('click', {
          category: 'mapachedev',
          section: 'home-mapachedev',
          element: 'calendly_cta',
          label: 'book_consultation',
          source: 'footer'
        });
        this.openCalendly();
      });
    }

    this.setupScrollTracking();
  }


  private openCalendly() {
    this.trackEvent("click_calendly");
    window.open("https://calendly.com/mapachedev/30min", "_blank");
  }

  private setupScrollTracking() {
    let half = false;
    let almost = false;

    window.addEventListener("scroll", () => {
      const ratio = window.scrollY / (document.body.scrollHeight - window.innerHeight);

      if (!half && ratio > 0.5) {
        half = true;
        this.trackEvent("scroll_50");
      }

      if (!almost && ratio > 0.9) {
        almost = true;
        this.trackEvent("scroll_90");
      }
    });
  }

  private async trackEvent(event: any) {
    try {
      await fetch("https://api.retool.com/v1/workflows/fbcfeb66-f620-4819-a30f-efaed5e4987a/startTrigger", {
        method: "POST",
        headers: { 
          "Content-Type": "text/plain",
        },
        body: JSON.stringify({
          "x-api-key": "retool_wk_14a990528b704db193299df16eab6695",
          event,
          path: location.pathname,
          timestamp: Date.now(),
          ua: navigator.userAgent,
          referrer: document.referrer,
          viewport: { w: window.innerWidth, h: window.innerHeight }
        })
      });
    } catch (err) {
      console.warn("Track error:", err);
    }
  }
}