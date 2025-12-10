export const projects = [
  {
    name: 'Mini Tienda (SaaS multi-tenant)',
    tagline: 'Plataforma offline-first con métricas, roles avanzados y app móvil POS',
    stack: [
      'Angular', 'Ionic', 'Go', 'Fiber', 'Postgres', 
      'Docker', 'Redis', 'Android', 'Linux', 'Nginx', 'Impresora termica POS'
    ],
    role: 'Fullstack Developer',
    desc: `
      Plataforma SaaS para control de inventarios, ventas y métricas. 
      Funciona como aplicación web + app móvil Android con impresión POS, 
      sincronización offline/online y multicliente con RLS.
    `,
    context: `
      Negocios sin infraestructura técnica (tiendas, papelerías, ferreterías) 
      necesitaban un sistema rápido, móvil y capaz de funcionar sin internet.
      También requerían reportes, métricas, tickets impresos y cuentas multiusuario.
    `,
    solution: [
      'Backend en Go + Fiber con arquitectura limpia, servicios y middlewares reutilizables',
      'PostgreSQL con Row Level Security (RLS) para aislamiento por tenant',
      'App móvil Android con Ionic + Capacitor, offline-first usando LocalForage',
      'Integración con impresoras térmicas POS por Bluetooth en Android',
      'Dashboards interactivos con Angular + Signals Stores + Lazy Modules',
      'Sincronización de datos con colas de tareas, retry y merge local → servidor',
      'Despliegue en VPS (IONOS) con Docker Compose, Postgres, Redis y Nginx',
      'Pipeline CI/CD con Bitbucket para build & deploy automáticos',
      'Cloudflare para DNS, SSL, caching y protección',
    ],
    results: [
      'Soporte real multi-tenant con aislamiento seguro por RLS',
      'Aplicación móvil operativa sin conexión (offline-first real)',
      'Impresión profesional de tickets vía Bluetooth',
      'Cargas 40% más rápidas con caching y SQL optimizado',
      'Reducción del tiempo de operación del negocio gracias a flujos optimizados',
    ],
    media: [
      './src/assets/projects/mini-tienda/1.jpg',
      './src/assets/projects/mini-tienda/2.jpg',
      './src/assets/projects/mini-tienda/3.jpg',
      './src/assets/projects/mini-tienda/4.jpg',
      './src/assets/projects/mini-tienda/5.jpg',
      './src/assets/projects/mini-tienda/6.jpg',
      './src/assets/projects/mini-tienda/7.jpg',
      './src/assets/projects/mini-tienda/8.jpg',
      './src/assets/projects/mini-tienda/9.jpg',
      './src/assets/projects/mini-tienda/10.jpg',
    ],
    links: {
      // live: 'https://inventariou.mapachedev.com',
      // repo: 'https://bitbucket.org/mapachedev/inventariou',
    },
    status: 'Desarrollo activo',
  },
  {
    name: 'OBD-II Fiesta App',
    tagline: 'Monitor automotriz en tiempo real vía BLE (ELM327)',
    stack: ['Ionic', 'Capacitor', 'BLE/Serial', 'ApexCharts', 'Android'],
    role: 'Frontend/Mobile Developer',
    desc: `
      Aplicación móvil que se conecta a un módulo ELM327 vía Bluetooth 
      para leer métricas del vehículo en tiempo real con dashboards animados.
    `,
    context: `
      Proyecto personal orientado a telemetría automotriz para un Ford Fiesta 2003. 
      La meta era crear un ecosistema de diagnóstico, gráficas y monitoreo continuo.
    `,
    solution: [
      'Conexión BLE estable usando Capacitor + plugin BLE',
      'Parsing de comandos OBD-II (modo, PID, payload)',
      'Dashboards en tiempo real con ApexCharts y animaciones fluidas',
      'Manejo de reconexión automática y latencia baja',
      'UI estilo cluster automotriz con indicadores dinámicos',
    ],
    results: [
      'Lecturas estables a 1Hz sin cortes',
      'Interfaz fluida con animaciones tipo gauge automotriz',
      'Base lista para logging, gráficas históricas y exportación',
    ],
    media: [
      './src/assets/projects/obd-2/1.jpg',
      './src/assets/projects/obd-2/2.jpg',
      './src/assets/projects/obd-2/3.jpg',
      './src/assets/projects/obd-2/4.jpg',
      './src/assets/projects/obd-2/5.jpg',
      './src/assets/projects/obd-2/6.jpg',
    ],
    links: { live: '', repo: '' },
    status: 'MVP funcional',
  },

  {
    name: 'Mapachito (Micro-framework JS)',
    tagline: 'Mini framework vanilla para apps reactivas y modulares',
    stack: ['TypeScript', 'Vite', 'ESM', 'DOM API', 'Reactive Routing'],
    role: 'Autor / Core Developer',
    desc: 'Micro-framework modular escrito desde cero para manejar componentes, ruteo reactivo y arquitectura extensible sin dependencias externas.',
    context: `
      Mapachito nació como un ejercicio de ingeniería para demostrar arquitectura avanzada 
      sin depender de frameworks grandes. 
      Se convirtió en el núcleo del portafolio, permitiendo componentes encapsulados,
      animaciones fluidas y navegación tipo SPA.
    `,
    solution: [
      'Router SPA con sincronización hash y ciclo de vida completo (render, mount, destroy)',
      'Sistema de reactividad propio: estado → DOM sin librerías externas',
      'Componente base extensible con gestión interna de eventos y hooks',
      'Integración fluida con Embla, Motion One y módulos externos sin coupling',
      'Build system con Vite + alias para imports de estilo framework real',
      'Modularización profesional: html-templates, nav manager, skills manager, etc.',
    ],
    results: [
      'Código limpio, auditado y documentado para evaluación profesional',
      'Arquitectura desacoplada entre UI, router y lógica interna',
      'Renderizado reactivo sin uso de frameworks (0 dependencias)',
      'Base estable que facilita el mantenimiento del portafolio completo',
    ],
    media: [],
    links: {
      repo: 'https://github.com/brandoncvdev/mapachito',
    },
    status: 'Estable y en evolución',
  },
  {
    name: 'Banca (Getxerpa)',
    tagline: 'Design system bancario con animaciones tipo historias',
    stack: ['Angular', 'Motion One', 'Design System', 'Low Code', 'Automatización'],
    role: 'Frontend/UI Developer · Low Code · Automatización',
    desc: `
      Desarrollo de componentes reutilizables y un design system moderno para 
      mejorar navegación, consistencia visual y microinteracciones en la app bancaria.
    `,
    context: `
      El proyecto requería unificar la experiencia visual entre onboarding, dashboard 
      y pantallas principales, además de reducir deuda técnica en UI y flujos repetitivos.
    `,
    solution: [
      'Design System propio con tokens, variables y componentes reutilizables',
      'Animaciones tipo “historias de Instagram” entre pantallas clave',
      'Transiciones fluidas usando Motion One + Angular Animations',
      'Documentación de componentes para adopción del equipo',
      'Automatización de flujos internos con Retool y n8n',
    ],
    results: [
      'Incremento notable de consistencia visual',
      'Mejoras en la fluidez de navegación',
      'Reducción del tiempo de desarrollo de nuevas pantallas',
    ],
    media: [
      './src/assets/projects/xerpa/1.jpg',
      './src/assets/projects/xerpa/2.jpg',
      './src/assets/projects/xerpa/3.jpg',
    ],
    links: { live: 'https://www.linkedin.com/company/getxerpa/posts/?feedView=all', repo: 'https://www.linkedin.com/company/getxerpa/posts/?feedView=all' },
    status: 'Proyecto implementado',
  },
];