export type ProjectCategory = "ui-ux" | "mobile" | "website";

export interface ProjectGalleryItem {
  type: "image" | "video";
  src: string;
  caption?: string;
  captionEs?: string;
}

export interface Project {
  slug: string;
  title: string;
  titleEs?: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  summaryEs?: string;
  description: string;
  descriptionEs?: string;
  tagline?: string;
  taglineEs?: string;
  builtItems?: string[];
  builtItemsEs?: string[];
  challenge?: string;
  challengeEs?: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  techStack?: string[];
  coverType: "image" | "video";
  coverSrc: string;
  gallery: ProjectGalleryItem[];
  collaborative?: boolean;
}

export const projects: Project[] = [
  {
    slug: "restopro-restaurant-system",
    title: "RestoPro — Restaurant Management (Local-First)",
    titleEs: "RestoPro — Gestión de Restaurante (Local-First)",
    category: "website",
    year: 2026,
    summary:
      "A Local-First point-of-sale and restaurant management system engineered to operate seamlessly without continuous internet.",
    summaryEs:
      "Sistema de punto de venta y gestión de restaurante diseñado con enfoque Local-First para operar sin depender de internet continuo.",
    description:
      "RestoPro is an end-to-end solution for restaurant operations, table orders, kitchen tickets, and billing. Built on a Local-First architecture, it guarantees high availability, instant UI response, and deferred background synchronization during peak hours.",
    descriptionEs:
      "RestoPro es una solución integral para el control operativo de restaurantes, gestión de órdenes en mesas, comandas de cocina y facturación. Diseñado bajo arquitectura Local-First para asegurar alta disponibilidad y sincronización diferida.",
    tagline:
      "Local-First architecture for restaurant billing and order workflows.",
    taglineEs:
      "Arquitectura Local-First para facturación y control de pedidos en restaurantes.",
    builtItems: [
      "Implemented Local-First architecture with client-side persistence and async sync",
      "Built end-to-end order flows: table management, digital kitchen tickets, and real-time billing",
      "Designed a responsive touch-friendly UI tailored for waitstaff and kitchen teams",
    ],
    builtItemsEs: [
      "Implementación de arquitectura Local-First con persistencia en cliente y sincronización asíncrona",
      "Control de flujo de órdenes: mesas, comanda digital de cocina y facturación en tiempo real",
      "Interfaz táctil de rápida respuesta pensada para personal de servicio y cocina",
    ],
    challenge:
      "Engineering network fault tolerance so the restaurant never halts operations during internet outages while keeping concurrent table bills and orders consistent.",
    challengeEs:
      "Diseñar la tolerancia a fallos de red para que el restaurante nunca detenga su operación durante cortes de conexión, manteniendo la integridad de las cuentas.",
    tags: ["TypeScript", "Local-First", "Node.js", "SQL", "Full Stack"],
    techStack: ["TypeScript", "Node.js", "SQL", "Local-First"],
    repoUrl: "https://github.com/Masterkey-DEV/restaurante",
    collaborative: true,
    coverType: "image",
    coverSrc: "/work/restopro/Panel de Administración RestoPro.png",
    gallery: [
      {
        type: "image",
        src: "/work/restopro/Panel de Administración RestoPro.png",
        caption: "Admin Control Panel",
        captionEs: "Panel de Administración RestoPro",
      },
      {
        type: "image",
        src: "/work/restopro/InterfazRestoProproductos.png",
        caption: "Products & POS Interface",
        captionEs: "Interfaz de Productos y Punto de Venta",
      },
      {
        type: "image",
        src: "/work/restopro/Dashboard de Reportes Diarios RestoPro2.png",
        caption: "Daily Reports Dashboard",
        captionEs: "Dashboard de Reportes Diarios",
      },
    ],
  },
  {
    slug: "antorcha-y-carbon",
    title: "Antorcha y Carbón — Commercial Web Platform",
    titleEs: "Antorcha y Carbón — Sitio Web Comercial",
    category: "website",
    year: 2026,
    summary:
      "A modern culinary web platform featuring an interactive menu catalog, responsive design, and continuous deployment on Vercel.",
    summaryEs:
      "Plataforma web gastronómica moderna con catálogo interactivo, diseño responsivo y despliegue continuo en Vercel.",
    description:
      "Corporate website and digital catalog for the 'Antorcha y Carbón' restaurant brand. Built with Next.js and Tailwind CSS, focused on fast loading performance, SEO optimization, mobile adaptability, and smooth menu browsing.",
    descriptionEs:
      "Sitio web corporativo y catálogo digital para el negocio gastronómico 'Antorcha y Carbón'. Desarrollado con Next.js y Tailwind CSS, enfocado en rendimiento de carga, SEO y adaptabilidad móvil.",
    tagline:
      "High-performance digital presence and interactive culinary catalog.",
    taglineEs:
      "Presencia digital y menú gastronómico interactivo de alto rendimiento.",
    builtItems: [
      "Developed a responsive front-end with Next.js, React, TypeScript, and Tailwind CSS",
      "Optimized visual assets to achieve high Core Web Vitals scores",
      "Configured CI/CD pipelines and production deployment on Vercel",
    ],
    builtItemsEs: [
      "Desarrollo frontend responsivo con Next.js, React, TypeScript y Tailwind CSS",
      "Optimización de assets gráficos y puntuaciones altas en Core Web Vitals",
      "Integración de flujo CI/CD y despliegue continuo en producción con Vercel",
    ],
    challenge:
      "Optimizing high-resolution food photography rendering to maintain sub-second load times on mobile networks.",
    challengeEs:
      "Optimizar la carga y renderizado de imágenes en alta resolución del menú para mantener tiempos de respuesta inferiores a un segundo en conexiones móviles.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/yoverth",
    liveUrl: "https://antorcha-y-carbon.vercel.app",
    collaborative: false,
    coverType: "video",
    coverSrc: "/work/antorcha-y-carbon/antorchaycarbon.mp4",
    gallery: [
      {
        type: "video",
        src: "/work/antorcha-y-carbon/antorchaycarbon.mp4",
        caption: "Interactive Platform Walkthrough",
        captionEs: "Recorrido Interactivo de la Plataforma",
      },
      {
        type: "image",
        src: "/work/antorcha-y-carbon/Captura de pantalla 2026-11-15 200558.png",
        caption: "Main Landing & Hero Section",
        captionEs: "Página Principal y Presentación",
      },
      {
        type: "image",
        src: "/work/antorcha-y-carbon/Captura de pantalla 2026-11-15 200615.png",
        caption: "Interactive Menu & Specialties",
        captionEs: "Menú Interactivo y Especialidades",
      },
      {
        type: "image",
        src: "/work/antorcha-y-carbon/Captura de pantalla 2026-11-15 200727.png",
        caption: "Order & Contact Experience",
        captionEs: "Experiencia de Pedidos y Contacto",
      },
    ],
  },
  {
    slug: "gestion-cafetera-app",
    title: "AgroCafé — Offline Agricultural Management",
    titleEs: "AgroCafé — Control Agrícola Offline",
    category: "mobile",
    year: 2026,
    summary:
      "A React Native and Expo mobile application built for small coffee growers with local persistence for field operations.",
    summaryEs:
      "Aplicación móvil en React Native y Expo pensada para pequeños caficultores con persistencia local y trabajo en campo.",
    description:
      "Mobile tool focused on harvest tracking, wage calculation, and farm administration for coffee producers. Operates 100% offline in rural areas without cellular coverage, supporting deferred synchronization.",
    descriptionEs:
      "Herramienta móvil enfocada en el registro de cosechas, cálculo de jornales y control administrativo para productores agrícolas. Opera 100% offline en zonas rurales.",
    tagline:
      "Offline field operations and accounting management for coffee growers.",
    taglineEs:
      "Gestión operativa y contable en campo sin dependencia de internet.",
    builtItems: [
      "Built the mobile interface using native React Native and Expo components",
      "Implemented on-device state persistence and weight-based payroll calculations",
      "Designed a high-contrast UI optimized for outdoor visibility",
    ],
    builtItemsEs: [
      "Desarrollo de interfaz móvil con componentes nativos de React Native y Expo",
      "Persistencia de estado en dispositivo y lógica de cálculo contable por pesaje y jornal",
      "Diseño de alto contraste y ergonomía para trabajo al aire libre",
    ],
    challenge:
      "Ensuring accounting accuracy and daily weight logs without relying on a constant remote server connection.",
    challengeEs:
      "Garantizar consistencia de datos contables y pesajes diarios sin acceso a un servidor remoto constante.",
    tags: ["React Native", "Expo", "TypeScript", "Mobile UI", "Offline-First"],
    techStack: ["React Native", "Expo", "TypeScript", "Mobile UI"],
    repoUrl: "https://github.com/yoverth",
    collaborative: false,
    coverType: "image",
    coverSrc: "/work/gestion-cafetera/cafeteria.png",
    gallery: [
      {
        type: "image",
        src: "/work/gestion-cafetera/cafeteria-cel.png",
        caption: "Mobile Harvest & Farm Dashboard",
        captionEs: "Panel Móvil de Cosecha y Finca",
      },
      {
        type: "image",
        src: "/work/gestion-cafetera/cafeteria-cel2.png",
        caption: "Daily Collection & Weight Logs",
        captionEs: "Registro Diario de Recolección y Pesaje",
      },
      {
        type: "image",
        src: "/work/gestion-cafetera/cafeteria-cel3.png",
        caption: "Expenses & Worker Management",
        captionEs: "Control de Gastos y Trabajadores",
      },
      {
        type: "video",
        src: "/work/gestion-cafetera/cateria-video.mp4",
        caption: "App Live Demo",
        captionEs: "Demostración en Vivo de la App",
      },
    ],
  },
  {
    slug: "enterprise-network-infrastructure",
    title: "Multi-Router WAN/LAN Enterprise Network",
    titleEs: "Infraestructura WAN/LAN Multi-Router",
    category: "website",
    year: 2026,
    summary:
      "Corporate network topology simulation featuring VLSM subnetting, OSPF dynamic routing, IPsec VPN tunnels, and serial links.",
    summaryEs:
      "Simulación de topología corporativa con direccionamiento VLSM, enrutamiento dinámico OSPF, túneles VPN IPsec y enlaces seriales.",
    description:
      "Design and implementation of an enterprise network architecture in Cisco Packet Tracer. Includes variable-length subnet mask (VLSM) segmentation, OSPF multi-router routing, IPsec VPN encryption policies, and packet flow verification.",
    descriptionEs:
      "Diseño e implementación de arquitectura de red empresarial en Cisco Packet Tracer. Incluye segmentación VLSM, enrutamiento dinámico OSPF, políticas de cifrado VPN IPsec y verificación ICMP.",
    tagline:
      "Enterprise network topology, OSPF, IPsec VPN, and VLSM addressing.",
    taglineEs:
      "Topología de redes corporativas, OSPF, VPN IPsec y direccionamiento VLSM.",
    builtItems: [
      "Configured OSPF dynamic routing and IPsec VPN tunnels across edge routers",
      "Designed efficient IPv4 subnetting schemes using VLSM",
      "Diagnosed network reachability using routing tables and ICMP analysis",
    ],
    builtItemsEs: [
      "Configuración de enrutamiento dinámico OSPF y túneles VPN IPsec en routers de borde",
      "Diseño y cálculo de subredes IPv4 eficientes con VLSM",
      "Diagnóstico de conectividad con tablas de enrutamiento y análisis ICMP",
    ],
    challenge:
      "Troubleshooting routing mismatches, ISAKMP/IPsec tunnel policies, and subnet mask discrepancies across remote LAN segments.",
    challengeEs:
      "Diagnosticar y resolver políticas de túneles ISAKMP/IPsec, tablas OSPF y máscaras VLSM entre segmentos LAN remotos.",
    tags: ["Cisco Packet Tracer", "OSPF", "IPsec VPN", "VLSM", "Networking"],
    techStack: ["Cisco Packet Tracer", "OSPF & VPN", "TCP/IP", "VLSM"],
    repoUrl: "https://github.com/yoverth",
    collaborative: true,
    coverType: "image",
    coverSrc: "/work/network-infra/Topología, OSPF y VPN IPsec en Packet Tracer.png",
    gallery: [
      {
        type: "image",
        src: "/work/network-infra/Topología, OSPF y VPN IPsec en Packet Tracer.png",
        caption: "OSPF & IPsec VPN Topology in Packet Tracer",
        captionEs: "Topología OSPF y VPN IPsec en Packet Tracer",
      },
      {
        type: "image",
        src: "/work/network-infra/Topología de red con OSPF y VPN.png",
        caption: "Multi-Router Network Architecture",
        captionEs: "Arquitectura de Red Multi-Router",
      },
      {
        type: "image",
        src: "/work/network-infra/Collage de redes_ Subnetting, OSPF y VPN.png",
        caption: "Subnetting, Routing Tables & CLI Configuration",
        captionEs: "Subnetting, Tablas de Enrutamiento y Configuración CLI",
      },
    ],
  },
];

export const collaborativeProjects = projects.filter(
  (project) => project.collaborative
);

export function getLocalizedProject(project: Project, lang: "en" | "es"): Project {
  if (lang === "en") return project;
  return {
    ...project,
    title: project.titleEs ?? project.title,
    summary: project.summaryEs ?? project.summary,
    description: project.descriptionEs ?? project.description,
    tagline: project.taglineEs ?? project.tagline,
    builtItems: project.builtItemsEs ?? project.builtItems,
    challenge: project.challengeEs ?? project.challenge,
    gallery: project.gallery.map((item) => ({
      ...item,
      caption: item.captionEs ?? item.caption,
    })),
  };
}