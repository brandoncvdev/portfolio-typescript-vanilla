export const aboutHTML = `
<section class="slide" id="portfolio-intro" aria-label="Sobre mí">
  <div class="about">

    <header class="about__header">
      <span class="about__badge">Sobre mí</span>
      <h2 class="about__title">Desarrollador Full Stack · Arquitectura de software</h2>
    </header>

    <div class="about__body">
      <p>
        Desarrollador Full Stack con más de seis años de experiencia. En el frontend trabajo con
        Angular (Signals, NgRx, RxJS) y React (TanStack); en el backend con Go (Fiber) y Node.js,
        sobre PostgreSQL; y despliego con Docker, Nginx, Cloudflare y pipelines de CI/CD.
      </p>
      <p>
        He diseñado sistemas multi-tenant con aislamiento por Row Level Security en PostgreSQL,
        apps offline-first que sincronizan con el servidor al recuperar la conexión, APIs
        documentadas con contratos OpenAPI y tipos generados para el frontend, y motores de rutas
        en Python con OR-Tools y PostGIS.
      </p>
      <p>
        En móvil uso Ionic con Capacitor, y Flutter cuando el proyecto necesita acceso nativo al
        hardware, como Bluetooth o GPS, e integro dispositivos con firmware propio en ESP32.
        También he construido servicios serverless en Cloudflare Workers y bots sobre las APIs
        de Telegram y WhatsApp.
      </p>
      <p>
        Desarrollo con agentes de IA (Claude Code, Codex) en un flujo guiado por especificaciones:
        especificación, implementación y revisión. Conecto los agentes a documentación actualizada con servidores
        MCP (Context7, Angular CLI) y he desplegado
        modelos Llama con Ollama en infraestructura propia, sin depender de APIs externas.
      </p>
      <p>
        Mi foco actual es la <strong>arquitectura de software</strong>: definir patrones, separar
        responsabilidades y tomar decisiones técnicas que permitan mantener y escalar los sistemas a largo plazo.
      </p>
    </div>

    <div class="about__stats">
      <div class="about__stat">
        <span class="about__stat-value">6+</span>
        <span class="about__stat-label">años de experiencia</span>
      </div>
      <div class="about__stat">
        <span class="about__stat-value">10+</span>
        <span class="about__stat-label">proyectos en producción</span>
      </div>
      <div class="about__stat">
        <span class="about__stat-value">E2E</span>
        <span class="about__stat-label">del diseño al despliegue</span>
      </div>
    </div>

  </div>
</section>
`;