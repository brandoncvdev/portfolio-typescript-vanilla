export const skillsHTML = `
  <section class="slide relative" id="skills" aria-label="Habilidades">
    <div id="skills-area">
      <div id="skills-controls">
        <button class="ctrl-btn" data-tip="Acercar" id="zoom-in">+</button>
        <button class="ctrl-btn" data-tip="Alejar" id="zoom-out">−</button>
        <button class="ctrl-btn" data-tip="Centrar diseño" id="reset-view">
          ⟳
        </button>
        <button class="ctrl-btn" 
        data-tip="Información: el diseño esta sobre un canvas con elementos arrastrables."
         id="info-btn">
          i
        </button>
      </div>

      <div id="skills-orbital" style="width:100%; height:100vh;"></div>

      <div id="skills-bubbles">
        <div class="bubble frontend" data-skill="frontend">
          <ul>
            <li>Angular de la v6 a la v20 (arquitectura modular, Signals, RxJS)</li>
            <li>Estado con NgRx + Signals</li>
            <li>React · TanStack</li>
            <li>Angular Material · Tailwind · Bootstrap</li>
            <li>Pruebas unitarias con Vitest y Jest</li>
            <li>Ionic (móvil & web · Capacitor · Android builds)</li>
            <li>TypeScript + Vanilla JS</li>
            <li>UI avanzada (sliders, stories, dashboards)</li>
            <li>Animaciones (MotionOne · CSS)</li>
            <li>Design Systems · componentes reutilizables</li>
            <li>Performance · lazy loading</li>
            <li>Colaboración con Figma/diseñadores</li>
          </ul>
        </div>

        <div class="bubble backend" data-skill="backend" >
          <ul>
            <li>Go (Fiber · middlewares · arquitectura limpia)</li>
            <li>Node.js · APIs REST · contratos OpenAPI</li>
            <li>Python · OR-Tools (optimización de rutas)</li>
            <li>JWT · refresh tokens · RBAC</li>
            <li>Multi-tenant · aislamiento de clientes</li>
            <li>REST · WebSockets</li>
            <li>Validación · sanitización · seguridad</li>
            <li>Postgres (migraciones, índices, triggers) · PostGIS</li>
            <li>RLS · multiclient isolation</li>
            <li>Modelado relacional escalable</li>
            <li>Consultas optimizadas · vistas</li>
            <li>Redis (cache · rate limit · storage temporal)</li>
            <li>Serverless con Cloudflare Workers · Webhooks</li>
            <li>Diseño de sistemas: multi-tenant, offline-first, sincronización</li>
          </ul>
        </div>

        <div class="bubble devops" data-skill="devops">
          <ul>
            <li>Docker · Docker Compose</li>
            <li>CI/CD con Bitbucket Pipelines</li>
            <li>Linux server · VPS IONOS</li>
            <li>Nginx (reverse proxy · headers)</li>
            <li>Cloudflare · DNS · SSL</li>
            <li>Debugging · logs · monitoreo</li>
            <li>Ambientes dev → prod</li>
          </ul>
        </div>

        <div class="bubble automation" data-skill="automation">
          <ul>
            <li>Retool (paneles internos)</li>
            <li>n8n (automatización y flujos)</li>
            <li>Bots de Telegram como interfaz operativa</li>
            <li>PowerShell · WMI/CIM · Pester (herramientas de TI)</li>
            <li>Integración por Webhooks</li>
            <li>Automatización de tareas repetitivas</li>
            <li>Productividad operativa</li>
          </ul>
        </div>

        <div class="bubble soft-skills" data-skill="soft-skills">
          <ul>
            <li>Atención al detalle (UI/UX/arquitectura)</li>
            <li>Autonomía end-to-end</li>
            <li>Resolución de problemas complejos</li>
            <li>Comunicación técnica clara</li>
            <li>Colaboración con diseño</li>
            <li>Mantenibilidad y rendimiento</li>
            <li>Mentalidad de producto</li>
          </ul>
        </div>
        <div class="bubble mobile" data-skill="mobile">
          <ul>
            <li>Apps nativas con Flutter (Bluetooth nativo, GPS)</li>
            <li>Firmware ESP32 para impresión térmica por Bluetooth</li>
            <li>Apps híbridas con Ionic + Angular</li>
            <li>Capacitor Plugins (cámara, archivos, sensores, BLE/Serial)</li>
            <li>Builds Android (firmas, keystore, splash/screens, optimización)</li>
            <li>Arquitectura modular para apps offline-first</li>
            <li>Integración de APIs REST y almacenamiento local (IndexedDB / SQLite)</li>
            <li>Animaciones fluidas tipo “native-feel” (gestures, transitions)</li>
            <li>Optimización para WebView (performance y responsividad)</li>
          </ul>
        </div>
      </div>
  
      <div class="bubble ia" data-skill="ai-llms">
        <ul>
          <li>Desarrollo con agentes: Claude Code y Codex</li>
          <li>Desarrollo guiado por especificaciones</li>
          <li>Uso de servidores MCP (Context7, Angular CLI) para documentación actualizada</li>
          <li>Modelos locales: Llama (Meta) con Ollama en entornos propios</li>
          <li>IA privada, sin enviar datos a servicios externos</li>
          <li>IA como acelerador diario: código, tests y documentación</li>
          <li>Agentes de código con revisión humana de cada cambio</li>
          <li>Debugging y análisis de logs asistidos por IA</li>
          <li>Diseño de prompts y contexto para resultados consistentes</li>
          <li>Aprendizaje acelerado de tecnologías nuevas con IA</li>
        </ul>
      </div>
    </div>
    
  </section>
`;