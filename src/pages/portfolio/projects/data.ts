import { Project } from "./projects";

export const projects: Array<Project> = [
  {
    name: 'Mini Tienda · Inventariou (SaaS multi-tenant)',
    tagline: 'POS en producción: unos 200 tickets al día y más de un año sin caídas',
    stack: [
      'Angular', 'Ionic', 'Go', 'Fiber', 'Postgres', 
      'Docker', 'Redis', 'Android', 'Linux', 'Nginx', 'ESP32', 'OpenAPI', 'Impresora térmica POS'
    ],
    role: 'Fullstack · Diseño de arquitectura',
    desc: `
      Plataforma SaaS para control de inventarios, ventas y métricas. 
      Funciona como aplicación web + app móvil Android con impresión POS, 
      sincronización offline/online y multicliente con RLS.
    `,
    context: `
      Tres negocios minoristas sin sistema (carnicería, abarrotes y comida rápida)
      necesitaban controlar ingresos y egresos desde un equipo compacto,
      incluso sin internet.
    `,
    solution: [
      'Inventariou (backend) en Go + Fiber: arquitectura limpia, JWT, roles, verificación por correo y contrato OpenAPI',
      'PostgreSQL con Row Level Security (RLS) para aislar los datos de cada cliente',
      'Mini Tienda (app POS) con Ionic + Capacitor, offline-first, con impresión térmica por Bluetooth y firmware propio en ESP32',
      'Dashboards en Angular con Signals Stores y módulos de carga diferida',
      'Despliegue con Docker Compose y Nginx, CI/CD en Bitbucket y Cloudflare al frente',
    ],
    results: [
      'Más de un año en producción sin caídas, con un promedio de 200 tickets diarios',
      'Reportes diarios y mensuales de los productos más y menos vendidos y de su margen',
      'Operación sin conexión, con sincronización automática al volver la red',
      'Datos aislados por cliente con RLS en PostgreSQL',
    ],
    media: [
      'projects/mini-tienda/demo.mp4',
      'projects/mini-tienda/1.jpg',
      'projects/mini-tienda/2.jpg',
      'projects/mini-tienda/3.jpg',
      'projects/mini-tienda/4.jpg',
      'projects/mini-tienda/5.jpg',
      'projects/mini-tienda/6.jpg',
      'projects/mini-tienda/7.jpg',
    ],
    links: {
      // live: 'https://inventariou.mapachedev.com',
      // repo: 'https://bitbucket.org/mapachedev/inventariou',
    },
    status: 'En producción · desarrollo activo',
  },
  {
    name: 'OBD2 Flutter',
    tagline: 'Diagnóstico automotriz que se conecta solo en 3 a 5 segundos',
    stack: ['Flutter', 'Bluetooth nativo', 'ELM327 · OBD-II', 'GPS', 'Android'],
    role: 'Autor · Mobile Developer',
    desc: `
      App móvil que se conecta sola al módulo ELM327 del auto por Bluetooth
      y muestra en vivo lo más útil para el día a día: temperatura y ajuste
      de combustible por banco, además de consumo, códigos y navegación.
    `,
    context: `
      Proyecto personal para un Ford Fiesta 2003. Los escáneres comunes solo
      leen el set de códigos que traen guardado, lo que limita el diagnóstico.
      La meta era hablar directo con la computadora del auto y monitorear el
      consumo de gasolina sin depender de un taller.
    `,
    solution: [
      'Migración de Ionic a Flutter: el plugin Bluetooth de Capacitor era básico y la conexión pesada de gestionar',
      'Integración nativa de Bluetooth: al subir al auto y encender el Bluetooth, la app se conecta sola',
      'Pantalla inicial con temperatura del motor y ajuste de combustible de los bancos 1 y 2',
      'Registro de cargas de gasolina y kilómetros recorridos para comparar lo cargado contra lo consumido',
      'Consola de códigos que se comunica directo con la ECU, sin limitarse a los códigos de un escáner',
      'Navegación con GPS hacia un destino, con ruta estimada',
    ],
    results: [
      'Conexión automática en 3 a 5 segundos, sin que el usuario haga nada',
      'Lectura directa de la ECU, sin depender del catálogo de un escáner',
      'Validada en uso diario: ayudó a detectar una falla en las bujías',
    ],
    media: [
      'projects/obd-2/demo.mp4',
      'projects/obd-2/1.jpg',
      'projects/obd-2/2.jpg',
      'projects/obd-2/3.jpg',
      'projects/obd-2/4.jpg',
      'projects/obd-2/5.jpg',
      'projects/obd-2/6.jpg',
    ],
    links: { live: '', repo: '' },
    status: 'En uso diario · en evolución',
  },
  {
    name: 'Bot de inventario en Telegram',
    tagline: 'Consultar y editar un inventario desde el chat, sin abrir otra app',
    stack: ['TypeScript', 'Cloudflare Workers', 'Telegram Bot API', 'Google Sheets API', 'Webhooks'],
    role: 'Autor · Backend Developer',
    desc: `
      Bot de Telegram que sirve como interfaz para un inventario guardado en Google Sheets:
      consultas, reportes y edición con permisos, corriendo sin servidor en Cloudflare Workers.
    `,
    context: `
      Se necesitaba consultar y actualizar un inventario de uso diario desde el teléfono,
      con bajo costo y poca fricción, y sin que cualquier persona pudiera modificar los datos.
    `,
    solution: [
      'Webhook en Cloudflare Workers con TypeScript, sin servidor que mantener',
      'Google Sheets como base de datos, leída y escrita con su API',
      'Menús con botones para filtrar reportes por estado y paginar resultados',
      'Búsqueda de equipos por dirección IP, último octeto o número de control',
      'Edición por campo o por registro completo, solo para usuarios autorizados',
      'Exportación de reportes a CSV desde el mismo chat',
    ],
    media: [
      'projects/telegram-bot/demo.mp4',
    ],
    links: { repo: 'https://github.com/brandoncvdev/inventory-bot-telegram' },
    status: 'MVP funcional',
  },
  {
    name: 'Gestor multi-tenant de bots de WhatsApp',
    tagline: 'Un solo backend que enruta cada número de WhatsApp al bot de su cliente',
    stack: ['Go', 'PostgreSQL', 'React', 'TanStack', 'WhatsApp Cloud API', 'OpenAPI'],
    role: 'Autor · Fullstack Developer',
    desc: `
      Plataforma sobre WhatsApp Cloud API (Meta) que recibe los mensajes de varios números
      y los enruta al bot de cada cliente, con un panel para administrarlos.
    `,
    solution: [
      'Enrutamiento de mensajes por número de teléfono hacia el bot de cada cliente',
      'Tokens de acceso de Meta cifrados en la base de datos',
      'Traspaso de la conversación a una persona, con aviso por correo',
      'Contrato OpenAPI con tipos generados para el frontend en React + TanStack',
      'Panel de administración de clientes, números y bots',
    ],
    media: [],
    links: {},
  },
  {
    name: 'Servidor MCP para diseño de UI',
    tagline: 'Conecta asistentes de IA con un modelo especializado en diseño de interfaces',
    stack: ['Node.js', 'Model Context Protocol'],
    role: 'Autor',
    desc: `
      Servidor de código abierto que implementa el Model Context Protocol (MCP) para que
      asistentes de IA puedan consultar a un modelo especializado en diseño de interfaces.
    `,
    solution: [
      'Implementación del protocolo MCP sobre Node.js',
    ],
    media: [],
    links: {},
    status: 'Código abierto',
  },
  {
    name: 'hawico · Inventario de hardware en Windows',
    tagline: 'Levantar el inventario de cada equipo con un doble clic y consolidarlo en un solo Excel',
    stack: ['PowerShell 5.1', 'WMI / CIM', 'Pester', 'ImportExcel', 'JSON', 'HTML'],
    role: 'Autor · Desarrollo de herramientas internas',
    desc: `
      Recolector portátil que corre desde una USB en equipos con Windows 10 y 11, junta el
      hardware, la red, la seguridad y la salud de cada máquina, y genera un reporte por equipo
      más un libro de Excel consolidado para toda la organización.
    `,
    context: `
      Hacía falta inventariar muchos equipos de distintas áreas sin instalar nada en ellos y
      entregar los datos en el formato de Excel que ya usaba la organización, evitando la captura a mano.
    `,
    solution: [
      'Lanzadores .cmd que piden permisos de administrador y no cierran la ventana si algo falla',
      'Inventario rápido o completo: CPU, RAM, discos, red, TPM, Secure Boot, BitLocker y periféricos',
      'Salud de discos con datos SMART y hallazgos con recomendación',
      'Reporte HTML y JSON por equipo, y un Excel consolidado con el formato institucional',
      'Menú de administración que importa registros, detecta equipos repetidos y marca lo que hay que revisar',
      'Catálogo de áreas configurable por organización y pruebas automatizadas con Pester',
    ],
    media: [],
    links: { repo: 'https://github.com/brandoncvdev/hawico' },
    status: 'Probado en equipos reales',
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
      'Router SPA con modo history o hash, guards y ciclo de vida (enter, leave, destroy)',
      'Componente base con separación estricta: render() solo HTML, onMount() lógica y eventos',
      'Sanitización de HTML integrada: elimina scripts, iframes y handlers inline',
      'Integración fluida con Embla, Motion One y módulos externos sin coupling',
      'Build system con Vite + alias para imports de estilo framework real',
      'Modularización profesional: html-templates, nav manager, skills manager, etc.',
    ],
    results: [
      'Core sin dependencias externas, publicado como paquete reutilizable',
      'Arquitectura desacoplada entre UI, router y lógica interna',
      'Transiciones entre rutas animadas con la Web Animations API',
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
      'projects/xerpa/1.jpg',
      'projects/xerpa/2.jpg',
      'projects/xerpa/3.jpg',
    ],
    links: { live: 'https://www.linkedin.com/company/getxerpa/posts/?feedView=all' },
    status: 'Proyecto implementado',
  },

  {
  name: 'Analytics & Observability System',
  tagline: 'Sistema de tracking propio orientado a observabilidad y mejora del producto',
  stack: [
    'TypeScript',
    'Go',
    'PostgreSQL',
    'SQL Aggregations',
    'Rate Limiting',
    'Security Tokens',
    'Bot Detection',
    'SPA Instrumentation'
  ],
  role: 'Fullstack / System Designer',
  desc: `
    Sistema de tracking y analítica desarrollado completamente desde cero,
    diseñado para medir uso real del producto sin depender de servicios externos
    ni recolectar información personal del usuario.
  `,
  context: `
    Muchos proyectos incorporan analytics como una capa externa enfocada
    en marketing. En este caso, el objetivo fue distinto: construir un sistema
    de observabilidad técnica que permita entender cómo se usan realmente
    las funcionalidades y flujos de una aplicación SPA o SaaS.
  `,
  solution: [
    'Modelo de eventos normalizado (screen_view, section_view, click, open)',
    'Contexto estructurado por evento: pantalla, sección, elemento y fuente',
    'API propia para recolección y consulta de métricas',
    'Agregaciones optimizadas por día, sección y tipo de evento',
    'Protección mediante token interno y rate limiting',
    'Detección básica de bots y tráfico no válido',
    'Arquitectura reutilizable en proyectos SaaS y SPAs',
  ],
  results: [
    'Visibilidad clara del uso real del producto',
    'Datos accionables para priorizar mejoras de UI y UX',
    'Sistema desacoplado de proveedores externos de analytics',
    'Respeto total por la privacidad del usuario',
    'Base sólida para métricas avanzadas y dashboards internos',
  ],
  media: [],
  links: {
    "live": "https://brandoncasvdev.retool.com/embedded/public/f9b7d0bf-fa30-42a9-96d6-6652e76553bf",
    "repo": "https://bitbucket.org/easy-front-for-us/tracking-mapachedev/src/main/"
  },
  status: 'Implementado y en uso',
}

];