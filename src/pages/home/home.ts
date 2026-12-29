import { Component } from "mapachito";
import { trackService } from "../../core/services/track.service";

const SERVICES = [
  {
    icon: '⬡',
    title: 'Diagnóstico Técnico',
    desc: 'Analizo tu situación actual y te indico el camino más eficiente.'
  },
  {
    icon: '◈',
    title: 'Consultoría Especializada',
    desc: 'Revisión de arquitectura, performance, escalabilidad y buenas prácticas.'
  },
  {
    icon: '⬙',
    title: 'Diseño de Arquitectura',
    desc: 'Soluciones robustas, modulares, multi-tenant y preparadas para crecer.'
  },
  {
    icon: '⬡',
    title: 'DevOps & Infraestructura',
    desc: 'Optimización de entornos, despliegues, CI/CD, Docker y servidores.'
  },
  {
    icon: '◈',
    title: 'Acompañamiento Mensual',
    desc: 'Guía continua para equipos, founders o proyectos en desarrollo.'
  },
];

const renderServiceCards = (services: typeof SERVICES): string =>
  services.map(s => `
    <div class="service-card">
      <span class="service-card__icon">${s.icon}</span>
      <h3 class="service-card__title">${s.title}</h3>
      <p class="service-card__desc">${s.desc}</p>
    </div>
  `).join('');

export class HomeComponent extends Component {
  render() {
    this.setHTML(`
      <div class="home">

        <!-- HERO -->
        <section class="home__hero">
          <div class="home__hero-content">
            <span class="home__badge">Consultoría Técnica</span>
            <h1 class="home__title">
              Desarrollo &amp; Arquitectura<br>de Software
            </h1>
            <p class="home__subtitle">
              Soluciones técnicas a medida, diseñadas para escalar
              y mejorar tus resultados.
            </p>
            <div class="home__cta">
              <button class="btn btn--primary btn--large" id="consultar">
                Agendar Diagnóstico
              </button>
              <button class="btn btn--secondary btn--large" id="contactar">
                Enviar Mensaje
              </button>
            </div>
            <a class="home__portfolio-link" id="ver-portafolio" href="/portfolio">
              ¿Buscas mi perfil como desarrollador? Ver mi portafolio →
            </a>
          </div>
        </section>

        <!-- VALUE -->
        <section class="home__value">
          <h2 class="home__value-title">Transformo ideas en plataformas sólidas</h2>
          <p class="home__value-desc">
            Evaluación técnica, diseño de arquitectura y acompañamiento profesional
            para crear productos confiables, modernos y bien construidos.
          </p>
        </section>

        <!-- SERVICES -->
        <section class="home__services">
          <h2 class="home__section-title">Servicios</h2>
          <div class="home__service-grid">
            ${renderServiceCards(SERVICES)}
          </div>
        </section>

        <!-- FINAL CTA -->
        <section class="home__final-cta">
          <h2 class="home__final-cta-title">¿Listo para avanzar tu proyecto?</h2>
          <p class="home__final-cta-desc">
            Agenda una sesión inicial y definamos el mejor enfoque para tu caso.
          </p>
          <button class="btn btn--primary btn--large" id="cta-final">
            Agendar Diagnóstico
          </button>
        </section>

        <!-- FOOTER -->
        <footer class="home__footer">
          <p>© <span data-current-year></span> MapacheDev · Consultoría Técnica</p>
          <nav class="home__legal-links">
            <a href="/#/privacy">Política de Privacidad</a>
            <span aria-hidden="true">·</span>
            <a href="/#/terms">Condiciones del Servicio</a>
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

    const yearEl = this.el.querySelector<HTMLElement>('[data-current-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    this.el.querySelector('#consultar')?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'home-mapachedev',
        element: 'calendly_cta',
        label: 'book_consultation',
        source: 'hero'
      });
      this.openCalendly();
    });

    this.el.querySelector('#contactar')?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'home-mapachedev',
        element: 'contact_email',
        label: 'send_email'
      });
      window.location.href = 'mailto:brandon@mapachedev.com';
    });

    this.el.querySelector('#ver-portafolio')?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'home-mapachedev',
        element: 'portfolio_link',
        label: 'go_to_portfolio',
        source: 'hero'
      });
    });

    this.el.querySelector('#cta-final')?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'home-mapachedev',
        element: 'calendly_cta',
        label: 'book_consultation',
        source: 'footer'
      });
      this.openCalendly();
    });

    this.setupScrollTracking();
  }

  private openCalendly() {
    window.open('https://calendly.com/mapachedev/30min', '_blank');
  }

  private setupScrollTracking() {
    let half = false;
    let almost = false;

    window.addEventListener('scroll', () => {
      const ratio = window.scrollY / (document.body.scrollHeight - window.innerHeight);

      if (!half && ratio > 0.5) {
        half = true;
        trackService.track('scroll', {
          category: 'mapachedev',
          section: 'home-mapachedev',
          label: 'scroll_50'
        });
      }

      if (!almost && ratio > 0.9) {
        almost = true;
        trackService.track('scroll', {
          category: 'mapachedev',
          section: 'home-mapachedev',
          label: 'scroll_90'
        });
      }
    });
  }
}
