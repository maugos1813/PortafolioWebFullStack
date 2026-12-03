import { asset } from "../lib/asset";

// Proyectos en producción (casos de estudio) y proyectos personales.
// Los textos van en { es, en }. Capturas: /public/proyectos/<slug>/, hechas con datos inventados.
// `images`: { src, kind: "desktop" | "mobile", caption }. La primera de escritorio es la portada de la tarjeta.
// `metrics`: añade aquí números reales (usuarios, vehículos, servicios al mes...). Vacío = no se muestra.

export const caseStudies = [
  {
    slug: "onetrack",
    name: "OneTrack",
    tagline: {
      es: "Plataforma propia de rastreo GPS de flotas, del dispositivo al mapa",
      en: "In-house GPS fleet tracking platform, from device to map",
    },
    client: {
      es: "En producción · empresa con flota de vehículos",
      en: "In production · company with a vehicle fleet",
    },
    role: {
      es: "Diseño, desarrollo y despliegue de punta a punta (backend, frontend y app iOS)",
      en: "End-to-end design, development and deployment (backend, frontend and iOS app)",
    },
    problem: {
      es: "La empresa necesitaba ver en tiempo real dónde están sus vehículos y consultar su historial de recorridos, sin depender de la plataforma cerrada del fabricante del GPS.",
      en: "The company needed to see where its vehicles are in real time and review their trip history, without depending on the GPS vendor's closed platform.",
    },
    solution: {
      es: "Plataforma multi-empresa que recibe directamente los datos de los dispositivos Teltonika FMB204, los decodifica, los guarda en una base de series temporales y los muestra en un dashboard web e iOS con mapa en vivo, histórico y alertas.",
      en: "Multi-tenant platform that receives data straight from Teltonika FMB204 devices, decodes it, stores it in a time-series database and shows it on a web and iOS dashboard with a live map, history and alerts.",
    },
    flow: ["GPS Teltonika FMB204", "TCP · Codec 8", "TimescaleDB + PostGIS", "API REST + WebSocket", "Web / iOS"],
    highlights: [
      {
        es: "Parser del protocolo binario Teltonika Codec 8 / 8 Extended con verificación CRC-16, probado contra los frames oficiales del fabricante.",
        en: "Parser for the Teltonika Codec 8 / 8 Extended binary protocol with CRC-16 checks, tested against the vendor's official frames.",
      },
      {
        es: "Servidor TCP de ingesta (handshake por IMEI y ACKs), con test de integración de punta a punta y simulador de dispositivo.",
        en: "TCP ingestion server (IMEI handshake and ACKs), with an end-to-end integration test and a device simulator.",
      },
      {
        es: "PostgreSQL con TimescaleDB (hypertables) para posiciones y PostGIS para consultas geoespaciales.",
        en: "PostgreSQL with TimescaleDB (hypertables) for positions and PostGIS for geospatial queries.",
      },
      {
        es: "Multi-tenant: cada empresa ve solo su flota. Posiciones en tiempo real por WebSocket.",
        en: "Multi-tenant: each company sees only its own fleet. Real-time positions over WebSocket.",
      },
      {
        es: "\"Iniciar sesión con OneTrack\" (OAuth con consentimiento) para que otras apps, como el sistema de gestión de transporte, lean los vehículos.",
        en: "\"Sign in with OneTrack\" (OAuth with consent) so other apps, such as the transport management system, can read vehicles.",
      },
    ],
    stack: ["TypeScript", "Node.js", "Fastify", "Drizzle ORM", "PostgreSQL", "TimescaleDB", "PostGIS", "WebSocket", "JWT", "Argon2", "Zod", "Swagger", "Docker", "React", "Tailwind CSS", "Google Maps", "Capacitor (iOS)"],
    metrics: [],
    images: [
      { src: asset("/proyectos/onetrack/desk-inicio.jpg"), kind: "desktop", caption: { es: "Inicio: estado de la flota en tiempo real", en: "Home: real-time fleet status" } },
      { src: asset("/proyectos/onetrack/mob-inicio.jpg"), kind: "mobile", caption: { es: "La misma vista en el móvil", en: "The same view on mobile" } },
      { src: asset("/proyectos/onetrack/desk-dispositivo.jpg"), kind: "desktop", caption: { es: "Ficha del GPS FMB204: puesta en marcha verificada paso a paso", en: "FMB204 GPS page: step-by-step setup checks" } },
      { src: asset("/proyectos/onetrack/desk-conduccion.jpg"), kind: "desktop", caption: { es: "Conducción: cada vehículo de la flota, por grupo", en: "Driving: every vehicle in the fleet, by group" } },
    ],
  },
  {
    slug: "gestion-transporte",
    name: { es: "Sistema de Gestión de Transporte", en: "Transport Management System" },
    tagline: {
      es: "Sistema de gestión completo para una empresa de transporte: web + app Android/iOS",
      en: "Complete management system for a transport company: web + Android/iOS app",
    },
    client: {
      es: "En producción · empresa de transporte en Italia",
      en: "In production · transport company in Italy",
    },
    role: {
      es: "Único desarrollador: análisis con el cliente, arquitectura, desarrollo, publicación y mantenimiento",
      en: "Sole developer: requirements with the client, architecture, development, release and maintenance",
    },
    problem: {
      es: "Servicios, horas de choferes, flota, multas y finanzas se llevaban en hojas de cálculo y mensajes sueltos, sin una vista única ni control de vencimientos.",
      en: "Services, driver hours, fleet, fines and finances lived in spreadsheets and scattered messages, with no single view and no control over expiry dates.",
    },
    solution: {
      es: "Una sola plataforma con servicios y compactación, pago a choferes por km y horas, finanzas, seguimiento GPS, portal de clientes, solicitudes, flota (vehículos, mecánica, vencimientos), multas y Area C, RRHH y memorándums.",
      en: "A single platform covering services, driver pay by km and hours, finances, GPS tracking, a client portal, requests, fleet (vehicles, maintenance, expiry dates), fines and Area C, HR and memos.",
    },
    flow: ["App Android/iOS + Web", "API Express", "Prisma + PostgreSQL", "R2 · Firebase · Resend · Claude"],
    highlights: [
      {
        es: "App nativa Android/iOS con Capacitor: GPS en segundo plano, cámara y notificaciones push (Firebase).",
        en: "Native Android/iOS app with Capacitor: background GPS, camera and push notifications (Firebase).",
      },
      {
        es: "Bot de Telegram que registra servicios desde mensajes de texto. La IA (Claude) solo entra como respaldo cuando las reglas no bastan, y recibe solo los clientes candidatos para reducir el costo.",
        en: "Telegram bot that logs services from text messages. AI (Claude) only steps in as a fallback when rules fall short, and receives only the candidate clients to keep costs down.",
      },
      {
        es: "Generación de PDFs e informes Excel, lectura de correos entrantes (IMAP) y envío de informes por email.",
        en: "PDF and Excel report generation, incoming email processing (IMAP) and emailed reports.",
      },
      {
        es: "Archivos en Cloudflare R2 (API S3) con URLs firmadas e imágenes optimizadas en el servidor.",
        en: "Files on Cloudflare R2 (S3 API) with signed URLs and server-side image optimization.",
      },
      {
        es: "Seguridad: JWT, Helmet, rate limiting y validación con Zod. El administrador crea sub-cuentas con roles.",
        en: "Security: JWT, Helmet, rate limiting and Zod validation. The admin creates sub-accounts with roles.",
      },
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "Capacitor", "Google Maps", "Recharts", "Node.js", "Express", "Prisma", "PostgreSQL", "Firebase", "Cloudflare R2", "Resend", "Claude API", "Zod"],
    metrics: [],
    images: [
      { src: asset("/proyectos/gestion-transporte/desk-registri.jpg"), kind: "desktop", caption: { es: "Registro de servicios del día, con zona, mercancía, estado y chofer", en: "Daily service log with zone, goods, status and driver" } },
      { src: asset("/proyectos/gestion-transporte/mob-inicio.jpg"), kind: "mobile", caption: { es: "App del chofer (interfaz en italiano)", en: "Driver app (Italian interface)" } },
      { src: asset("/proyectos/gestion-transporte/desk-veicoli.jpg"), kind: "desktop", caption: { es: "Flota: estado, mantenimiento y kilómetros del mes", en: "Fleet: status, maintenance and monthly mileage" } },
    ],
  },
  {
    slug: "one-driver-express",
    name: "ONE DRIVER Express",
    tagline: {
      es: "App de choferes y gestión de flota usada a diario por una empresa de transporte",
      en: "Driver app and fleet management used daily by a transport company",
    },
    client: {
      es: "En producción · empresa de transporte en Italia",
      en: "In production · transport company in Italy",
    },
    role: {
      es: "Desarrollo completo de la versión actual: API, base de datos, app móvil, documentación y guía para choferes",
      en: "Full development of the current version: API, database, mobile app, documentation and driver guide",
    },
    problem: {
      es: "Los choferes reportaban servicios, horas, gastos y documentos por canales distintos, y la oficina tenía que reconstruir todo a mano para pagar y facturar.",
      en: "Drivers reported services, hours, expenses and documents through different channels, and the office had to rebuild everything by hand to pay and invoice.",
    },
    solution: {
      es: "App para choferes y panel para la oficina conectados a una API única: servicios y cierre de horas, combustible, peajes, paradas, multas, nóminas, permisos y asistencia, vencimientos, cobros pendientes y seguimiento GPS.",
      en: "Driver app and office dashboard connected to a single API: services and hour sign-off, fuel, tolls, stops, fines, payslips, leave and attendance, expiry dates, unpaid invoices and GPS tracking.",
    },
    flow: [
      { es: "App choferes (Android/iOS)", en: "Driver app (Android/iOS)" },
      "API REST Express",
      "Prisma + PostgreSQL",
      { es: "Panel oficina · Telegram", en: "Office dashboard · Telegram" },
    ],
    highlights: [
      {
        es: "Más de 25 módulos de negocio sobre un modelo de datos de 26 tablas.",
        en: "25+ business modules on a 26-table data model.",
      },
      {
        es: "Roles con permisos por área (Admin, Responsable, Chofer, RRHH) y un \"modo chofer\" que solo puede bajar permisos.",
        en: "Role-based access per area (Admin, Manager, Driver, HR) and a \"driver mode\" that can only lower permissions.",
      },
      {
        es: "API documentada con OpenAPI y respuestas y errores homogéneos.",
        en: "API documented with OpenAPI, with consistent responses and errors.",
      },
      {
        es: "Límite de intentos en login y registro, compresión de imágenes en el servidor y fechas en UTC mostradas en hora de Roma.",
        en: "Rate-limited login and sign-up, server-side image compression, and UTC dates shown in Rome time.",
      },
      {
        es: "Guía de uso en PDF para los choferes, escrita para usuarios no técnicos.",
        en: "PDF user guide for drivers, written for non-technical users.",
      },
    ],
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Zod", "JWT", "OpenAPI", "Capacitor", "iOS", "Android", "Telegram Bot API", "Render"],
    metrics: [],
    images: [
      { src: asset("/proyectos/one-driver-express/desk-vehiculos.jpg"), kind: "desktop", caption: { es: "Panel de oficina: flota y alertas", en: "Office dashboard: fleet and alerts" } },
      { src: asset("/proyectos/one-driver-express/mob-inicio.jpg"), kind: "mobile", caption: { es: "App del chofer: servicios pendientes", en: "Driver app: pending services" } },
      { src: asset("/proyectos/one-driver-express/mob-horas.jpg"), kind: "mobile", caption: { es: "App del chofer: horas del mes", en: "Driver app: monthly hours" } },
      { src: asset("/proyectos/one-driver-express/desk-login.jpg"), kind: "desktop", caption: { es: "Pantalla de acceso", en: "Sign-in screen" } },
    ],
  },
];

export const sideProjects = [
  {
    title: "User Management API",
    description: {
      es: "API REST de usuarios con registro, login, roles (user/admin), rutas protegidas con JWT y documentación interactiva con Swagger.",
      en: "Users REST API with sign-up, login, roles (user/admin), JWT-protected routes and interactive Swagger docs.",
    },
    stack: ["Node.js", "Express", "MySQL", "JWT", "Bcrypt", "Swagger"],
    image: asset("/swagger.png"),
    demoLink: "https://auth-roles-api-production.up.railway.app/api/docs/",
    repoLink: "https://github.com/maugos1813/auth-roles-api",
  },
  {
    title: { es: "Creador de PDFs", en: "PDF Builder" },
    description: {
      es: "Une imágenes y varios PDFs en un único documento, con arrastrar y soltar y ordenación de páginas, todo en el navegador.",
      en: "Merges images and multiple PDFs into a single document, with drag and drop and page ordering, all in the browser.",
    },
    stack: ["React", "Tailwind CSS"],
    image: asset("/maugospdfs.png"),
    demoLink: "https://maugospdf.netlify.app/",
    repoLink: "https://github.com/maugos1813/PDF",
  },
  {
    title: "Web Templates",
    description: {
      es: "Tienda de plantillas web organizadas por nivel de complejidad, con vista previa en tiempo real.",
      en: "Store for website templates organized by complexity level, with live preview.",
    },
    stack: ["React", "Tailwind CSS", "React Router"],
    image: asset("/plantillaservices.png"),
    demoLink: "https://maudevtech.netlify.app/",
    repoLink: "https://github.com/maugos1813/Maudev",
  },
];
