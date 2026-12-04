import { asset } from "../lib/asset";

// Proyectos en producción (casos de estudio) y proyectos personales.
// Los textos van en { es, en, it }. Capturas: /public/capturas/<slug>/, hechas con datos inventados.
// `images`: { src, kind: "desktop" | "mobile", caption }. La primera de escritorio es la portada de la tarjeta.
// `links` (opcional): { live, repo }. `screensNote` (opcional): sustituye la nota de capturas con datos de ejemplo.
// `metrics`: añade aquí números reales (usuarios, vehículos, servicios al mes...). Vacío = no se muestra.

export const caseStudies = [
  {
    slug: "onetrack",
    name: "OneTrack",
    tagline: {
      es: "Plataforma propia de rastreo GPS de flotas, del dispositivo al mapa",
      en: "In-house GPS fleet tracking platform, from device to map",
      it: "Piattaforma proprietaria di tracciamento GPS per flotte, dal dispositivo alla mappa",
    },
    client: {
      es: "En producción · empresa con flota de vehículos",
      en: "In production · company with a vehicle fleet",
      it: "In produzione · azienda con una flotta di veicoli",
    },
    role: {
      es: "Diseño, desarrollo y despliegue de punta a punta (backend, frontend y app iOS)",
      en: "End-to-end design, development and deployment (backend, frontend and iOS app)",
      it: "Progettazione, sviluppo e rilascio end-to-end (backend, frontend e app iOS)",
    },
    problem: {
      es: "La empresa necesitaba ver en tiempo real dónde están sus vehículos y consultar su historial de recorridos, sin depender de la plataforma cerrada del fabricante del GPS.",
      en: "The company needed to see where its vehicles are in real time and review their trip history, without depending on the GPS vendor's closed platform.",
      it: "L'azienda aveva bisogno di vedere in tempo reale dove si trovano i suoi veicoli e di consultare lo storico dei percorsi, senza dipendere dalla piattaforma chiusa del produttore del GPS.",
    },
    solution: {
      es: "Plataforma multi-empresa que recibe directamente los datos de los dispositivos Teltonika FMB204, los decodifica, los guarda en una base de series temporales y los muestra en un dashboard web e iOS con mapa en vivo, histórico y alertas.",
      en: "Multi-tenant platform that receives data straight from Teltonika FMB204 devices, decodes it, stores it in a time-series database and shows it on a web and iOS dashboard with a live map, history and alerts.",
      it: "Piattaforma multi-azienda che riceve i dati direttamente dai dispositivi Teltonika FMB204, li decodifica, li salva in un database di serie temporali e li mostra in una dashboard web e iOS con mappa in tempo reale, storico e avvisi.",
    },
    flow: ["GPS Teltonika FMB204", "TCP · Codec 8", "TimescaleDB + PostGIS", "API REST + WebSocket", "Web / iOS"],
    highlights: [
      {
        es: "Parser del protocolo binario Teltonika Codec 8 / 8 Extended con verificación CRC-16, probado contra los frames oficiales del fabricante.",
        en: "Parser for the Teltonika Codec 8 / 8 Extended binary protocol with CRC-16 checks, tested against the vendor's official frames.",
        it: "Parser del protocollo binario Teltonika Codec 8 / 8 Extended con verifica CRC-16, testato sui frame ufficiali del produttore.",
      },
      {
        es: "Servidor TCP de ingesta (handshake por IMEI y ACKs), con test de integración de punta a punta y simulador de dispositivo.",
        en: "TCP ingestion server (IMEI handshake and ACKs), with an end-to-end integration test and a device simulator.",
        it: "Server TCP di acquisizione (handshake tramite IMEI e ACK), con test di integrazione end-to-end e simulatore di dispositivo.",
      },
      {
        es: "PostgreSQL con TimescaleDB (hypertables) para posiciones y PostGIS para consultas geoespaciales.",
        en: "PostgreSQL with TimescaleDB (hypertables) for positions and PostGIS for geospatial queries.",
        it: "PostgreSQL con TimescaleDB (hypertable) per le posizioni e PostGIS per le query geospaziali.",
      },
      {
        es: "Multi-tenant: cada empresa ve solo su flota. Posiciones en tiempo real por WebSocket.",
        en: "Multi-tenant: each company sees only its own fleet. Real-time positions over WebSocket.",
        it: "Multi-azienda: ogni azienda vede solo la propria flotta. Posizioni in tempo reale tramite WebSocket.",
      },
      {
        es: "\"Iniciar sesión con OneTrack\" (OAuth con consentimiento) para que otras apps, como el sistema de gestión de transporte, lean los vehículos.",
        en: "\"Sign in with OneTrack\" (OAuth with consent) so other apps, such as the transport management system, can read vehicles.",
        it: "\"Accedi con OneTrack\" (OAuth con consenso) per permettere ad altre app, come il gestionale trasporti, di leggere i veicoli.",
      },
    ],
    stack: ["TypeScript", "Node.js", "Fastify", "Drizzle ORM", "PostgreSQL", "TimescaleDB", "PostGIS", "WebSocket", "JWT", "Argon2", "Zod", "Swagger", "Docker", "React", "Tailwind CSS", "Google Maps", "Capacitor (iOS)"],
    metrics: [],
    images: [
      { src: asset("/capturas/onetrack/desk-inicio.jpg"), kind: "desktop", caption: { es: "Inicio: estado de la flota en tiempo real", en: "Home: real-time fleet status", it: "Home: stato della flotta in tempo reale" } },
      { src: asset("/capturas/onetrack/mob-inicio.jpg"), kind: "mobile", caption: { es: "La misma vista en el móvil", en: "The same view on mobile", it: "La stessa vista da smartphone" } },
      { src: asset("/capturas/onetrack/desk-dispositivo.jpg"), kind: "desktop", caption: { es: "Ficha del GPS FMB204: puesta en marcha verificada paso a paso", en: "FMB204 GPS page: step-by-step setup checks", it: "Scheda del GPS FMB204: messa in funzione verificata passo dopo passo" } },
      { src: asset("/capturas/onetrack/desk-conduccion.jpg"), kind: "desktop", caption: { es: "Conducción: cada vehículo de la flota, por grupo", en: "Driving: every vehicle in the fleet, by group", it: "Guida: ogni veicolo della flotta, per gruppo" } },
    ],
  },
  {
    slug: "gestion-transporte",
    name: { es: "Sistema de Gestión de Transporte", en: "Transport Management System", it: "Gestionale Trasporti" },
    tagline: {
      es: "Sistema de gestión completo para una empresa de transporte: web + app Android/iOS",
      en: "Complete management system for a transport company: web + Android/iOS app",
      it: "Gestionale completo per un'azienda di trasporti: web + app Android/iOS",
    },
    client: {
      es: "En producción · empresa de transporte en Italia",
      en: "In production · transport company in Italy",
      it: "In produzione · azienda di trasporti in Italia",
    },
    role: {
      es: "Único desarrollador: análisis con el cliente, arquitectura, desarrollo, publicación y mantenimiento",
      en: "Sole developer: requirements with the client, architecture, development, release and maintenance",
      it: "Unico sviluppatore: analisi con il cliente, architettura, sviluppo, rilascio e manutenzione",
    },
    problem: {
      es: "Servicios, horas de choferes, flota, multas y finanzas se llevaban en hojas de cálculo y mensajes sueltos, sin una vista única ni control de vencimientos.",
      en: "Services, driver hours, fleet, fines and finances lived in spreadsheets and scattered messages, with no single view and no control over expiry dates.",
      it: "Servizi, ore degli autisti, flotta, multe e contabilità erano sparsi tra fogli di calcolo e messaggi, senza una visione unica né un controllo delle scadenze.",
    },
    solution: {
      es: "Una sola plataforma con servicios y compactación, pago a choferes por km y horas, finanzas, seguimiento GPS, portal de clientes, solicitudes, flota (vehículos, mecánica, vencimientos), multas y Area C, RRHH y memorándums.",
      en: "A single platform covering services, driver pay by km and hours, finances, GPS tracking, a client portal, requests, fleet (vehicles, maintenance, expiry dates), fines and Area C, HR and memos.",
      it: "Un'unica piattaforma per servizi, compensi autisti a km e a ore, contabilità, tracciamento GPS, portale clienti, richieste, flotta (veicoli, manutenzione, scadenze), multe e Area C, risorse umane e comunicazioni interne.",
    },
    flow: ["App Android/iOS + Web", "API Express", "Prisma + PostgreSQL", "R2 · Firebase · Resend · Claude"],
    highlights: [
      {
        es: "App nativa Android/iOS con Capacitor: GPS en segundo plano, cámara y notificaciones push (Firebase).",
        en: "Native Android/iOS app with Capacitor: background GPS, camera and push notifications (Firebase).",
        it: "App nativa Android/iOS con Capacitor: GPS in background, fotocamera e notifiche push (Firebase).",
      },
      {
        es: "Bot de Telegram que registra servicios desde mensajes de texto. La IA (Claude) solo entra como respaldo cuando las reglas no bastan, y recibe solo los clientes candidatos para reducir el costo.",
        en: "Telegram bot that logs services from text messages. AI (Claude) only steps in as a fallback when rules fall short, and receives only the candidate clients to keep costs down.",
        it: "Bot Telegram che registra i servizi da messaggi di testo. L'IA (Claude) interviene solo come fallback quando le regole non bastano, e riceve solo i clienti candidati per contenere i costi.",
      },
      {
        es: "Generación de PDFs e informes Excel, lectura de correos entrantes (IMAP) y envío de informes por email.",
        en: "PDF and Excel report generation, incoming email processing (IMAP) and emailed reports.",
        it: "Generazione di PDF e report Excel, lettura delle email in arrivo (IMAP) e invio dei report via email.",
      },
      {
        es: "Archivos en Cloudflare R2 (API S3) con URLs firmadas e imágenes optimizadas en el servidor.",
        en: "Files on Cloudflare R2 (S3 API) with signed URLs and server-side image optimization.",
        it: "File su Cloudflare R2 (API S3) con URL firmati e immagini ottimizzate lato server.",
      },
      {
        es: "Seguridad: JWT, Helmet, rate limiting y validación con Zod. El administrador crea sub-cuentas con roles.",
        en: "Security: JWT, Helmet, rate limiting and Zod validation. The admin creates sub-accounts with roles.",
        it: "Sicurezza: JWT, Helmet, rate limiting e validazione con Zod. L'amministratore crea sotto-account con ruoli.",
      },
    ],
    stack: ["React 19", "Vite", "Tailwind CSS", "Capacitor", "Google Maps", "Recharts", "Node.js", "Express", "Prisma", "PostgreSQL", "Firebase", "Cloudflare R2", "Resend", "Claude API", "Zod"],
    metrics: [],
    images: [
      { src: asset("/capturas/gestion-transporte/desk-registri.jpg"), kind: "desktop", caption: { es: "Registro de servicios del día, con zona, mercancía, estado y chofer", en: "Daily service log with zone, goods, status and driver", it: "Registro dei servizi del giorno, con zona, merce, stato e autista" } },
      { src: asset("/capturas/gestion-transporte/mob-inicio.jpg"), kind: "mobile", caption: { es: "App del chofer (interfaz en italiano)", en: "Driver app (Italian interface)", it: "App dell'autista (interfaccia in italiano)" } },
      { src: asset("/capturas/gestion-transporte/desk-veicoli.jpg"), kind: "desktop", caption: { es: "Flota: estado, mantenimiento y kilómetros del mes", en: "Fleet: status, maintenance and monthly mileage", it: "Flotta: stato, manutenzione e chilometri del mese" } },
    ],
  },
  {
    slug: "one-driver-express",
    name: "ONE DRIVER Express",
    tagline: {
      es: "App de choferes y gestión de flota usada a diario por una empresa de transporte",
      en: "Driver app and fleet management used daily by a transport company",
      it: "App per autisti e gestione della flotta, usata ogni giorno da un'azienda di trasporti",
    },
    client: {
      es: "En producción · empresa de transporte en Italia",
      en: "In production · transport company in Italy",
      it: "In produzione · azienda di trasporti in Italia",
    },
    role: {
      es: "Desarrollo completo de la versión actual: API, base de datos, app móvil, documentación y guía para choferes",
      en: "Full development of the current version: API, database, mobile app, documentation and driver guide",
      it: "Sviluppo completo della versione attuale: API, database, app mobile, documentazione e guida per gli autisti",
    },
    problem: {
      es: "Los choferes reportaban servicios, horas, gastos y documentos por canales distintos, y la oficina tenía que reconstruir todo a mano para pagar y facturar.",
      en: "Drivers reported services, hours, expenses and documents through different channels, and the office had to rebuild everything by hand to pay and invoice.",
      it: "Gli autisti comunicavano servizi, ore, spese e documenti su canali diversi, e l'ufficio doveva ricostruire tutto a mano per pagare e fatturare.",
    },
    solution: {
      es: "App para choferes y panel para la oficina conectados a una API única: servicios y cierre de horas, combustible, peajes, paradas, multas, nóminas, permisos y asistencia, vencimientos, cobros pendientes y seguimiento GPS.",
      en: "Driver app and office dashboard connected to a single API: services and hour sign-off, fuel, tolls, stops, fines, payslips, leave and attendance, expiry dates, unpaid invoices and GPS tracking.",
      it: "App per gli autisti e pannello per l'ufficio collegati a un'unica API: servizi e chiusura ore, carburante, pedaggi, soste, multe, buste paga, permessi e presenze, scadenze, insoluti e tracciamento GPS.",
    },
    flow: [
      { es: "App choferes (Android/iOS)", en: "Driver app (Android/iOS)", it: "App autisti (Android/iOS)" },
      "API REST Express",
      "Prisma + PostgreSQL",
      { es: "Panel oficina · Telegram", en: "Office dashboard · Telegram", it: "Pannello ufficio · Telegram" },
    ],
    highlights: [
      {
        es: "Más de 25 módulos de negocio sobre un modelo de datos de 26 tablas.",
        en: "25+ business modules on a 26-table data model.",
        it: "Oltre 25 moduli di business su un modello dati di 26 tabelle.",
      },
      {
        es: "Roles con permisos por área (Admin, Responsable, Chofer, RRHH) y un \"modo chofer\" que solo puede bajar permisos.",
        en: "Role-based access per area (Admin, Manager, Driver, HR) and a \"driver mode\" that can only lower permissions.",
        it: "Ruoli con permessi per area (Admin, Responsabile, Autista, HR) e una \"modalità autista\" che può solo ridurre i permessi.",
      },
      {
        es: "API documentada con OpenAPI y respuestas y errores homogéneos.",
        en: "API documented with OpenAPI, with consistent responses and errors.",
        it: "API documentata con OpenAPI, con risposte ed errori uniformi.",
      },
      {
        es: "Límite de intentos en login y registro, compresión de imágenes en el servidor y fechas en UTC mostradas en hora de Roma.",
        en: "Rate-limited login and sign-up, server-side image compression, and UTC dates shown in Rome time.",
        it: "Limite di tentativi su login e registrazione, compressione delle immagini lato server e date in UTC mostrate nell'ora di Roma.",
      },
      {
        es: "Guía de uso en PDF para los choferes, escrita para usuarios no técnicos.",
        en: "PDF user guide for drivers, written for non-technical users.",
        it: "Guida d'uso in PDF per gli autisti, scritta per utenti non tecnici.",
      },
    ],
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Zod", "JWT", "OpenAPI", "Capacitor", "iOS", "Android", "Telegram Bot API", "Render"],
    metrics: [],
    images: [
      { src: asset("/capturas/one-driver-express/desk-vehiculos.jpg"), kind: "desktop", caption: { es: "Panel de oficina: flota y alertas", en: "Office dashboard: fleet and alerts", it: "Pannello ufficio: flotta e avvisi" } },
      { src: asset("/capturas/one-driver-express/mob-inicio.jpg"), kind: "mobile", caption: { es: "App del chofer: servicios pendientes", en: "Driver app: pending services", it: "App dell'autista: servizi in sospeso" } },
      { src: asset("/capturas/one-driver-express/mob-horas.jpg"), kind: "mobile", caption: { es: "App del chofer: horas del mes", en: "Driver app: monthly hours", it: "App dell'autista: ore del mese" } },
      { src: asset("/capturas/one-driver-express/desk-login.jpg"), kind: "desktop", caption: { es: "Pantalla de acceso", en: "Sign-in screen", it: "Schermata di accesso" } },
    ],
  },
  {
    slug: "gamaagostinelli",
    name: "GamaAgostinelli",
    tagline: {
      es: "Web de mi servicio de landing pages para clínicas y negocios, en producción con dominio propio",
      en: "Website for my landing page service for clinics and small businesses, live on its own domain",
      it: "Sito del mio servizio di landing page per cliniche e attività, in produzione su dominio proprio",
    },
    client: {
      es: "En producción · negocio propio en Chile",
      en: "In production · my own business in Chile",
      it: "In produzione · attività propria in Cile",
    },
    role: {
      es: "Negocio propio: diseño, desarrollo, textos, despliegue y mantenimiento",
      en: "My own business: design, development, copywriting, deployment and maintenance",
      it: "Attività propria: design, sviluppo, testi, rilascio e manutenzione",
    },
    problem: {
      es: "Necesitaba un canal propio para conseguir clientes: una web que explicara la oferta a clínicas y negocios, mostrara ejemplos reales y convirtiera visitas en conversaciones.",
      en: "I needed my own channel to win clients: a website that explains the offer to clinics and small businesses, shows real examples and turns visits into conversations.",
      it: "Mi serviva un canale proprio per trovare clienti: un sito che spiegasse l'offerta a cliniche e attività, mostrasse esempi reali e trasformasse le visite in conversazioni.",
    },
    solution: {
      es: "Landing de una sola página pensada para convertir: propuesta de valor, problemas del cliente, comparativa con una web tradicional, ejemplos de landings para clínicas, testimonios y contacto, con formulario que llega por email, WhatsApp siempre visible y una barra de llamada a la acción que aparece al hacer scroll.",
      en: "A single-page landing built to convert: value proposition, client pain points, a comparison with a traditional website, sample landings for clinics, testimonials and contact, with a form delivered by email, an always-visible WhatsApp button and a call-to-action bar that appears on scroll.",
      it: "Landing a pagina singola pensata per convertire: proposta di valore, problemi del cliente, confronto con un sito tradizionale, esempi di landing per cliniche, testimonianze e contatti, con modulo che arriva via email, WhatsApp sempre visibile e una barra di invito all'azione che compare con lo scroll.",
    },
    flow: [
      { es: "Visitante (web / móvil)", en: "Visitor (web / mobile)", it: "Visitatore (web / mobile)" },
      "React + TypeScript (Vite)",
      "Vercel · gamaagostinelli.cl",
      { es: "EmailJS → email · WhatsApp", en: "EmailJS → email · WhatsApp", it: "EmailJS → email · WhatsApp" },
    ],
    highlights: [
      {
        es: "En producción con dominio propio (gamaagostinelli.cl), desplegada en Vercel.",
        en: "Live on its own domain (gamaagostinelli.cl), deployed on Vercel.",
        it: "In produzione su dominio proprio (gamaagostinelli.cl), con rilascio su Vercel.",
      },
      {
        es: "Estructura orientada a conversión: llamada a la acción en la portada, barra fija que aparece al hacer scroll, botón flotante de WhatsApp y formulario de contacto.",
        en: "Conversion-focused structure: call to action in the hero, a sticky bar that appears on scroll, a floating WhatsApp button and a contact form.",
        it: "Struttura orientata alla conversione: invito all'azione in apertura, barra fissa che compare con lo scroll, pulsante WhatsApp flottante e modulo di contatto.",
      },
      {
        es: "Formulario de contacto sin backend propio gracias a EmailJS, con avisos de éxito o error.",
        en: "Contact form with no backend of its own thanks to EmailJS, with success and error notices.",
        it: "Modulo di contatto senza backend proprio grazie a EmailJS, con avvisi di successo o errore.",
      },
      {
        es: "Tema claro/oscuro y cuatro colores de marca intercambiables con variables CSS, guardados en el navegador.",
        en: "Light/dark theme and four switchable brand colors built on CSS variables, saved in the browser.",
        it: "Tema chiaro/scuro e quattro colori del brand intercambiabili tramite variabili CSS, salvati nel browser.",
      },
      {
        es: "SEO y redes: meta descripción, URL canónica y Open Graph / Twitter Cards para que el enlace se vea bien al compartirlo por WhatsApp o LinkedIn.",
        en: "SEO and social: meta description, canonical URL and Open Graph / Twitter Cards so the link looks right when shared on WhatsApp or LinkedIn.",
        it: "SEO e social: meta description, URL canonico e Open Graph / Twitter Card perché il link si veda bene quando viene condiviso su WhatsApp o LinkedIn.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion", "EmailJS", "Vercel", "Lovable"],
    metrics: [],
    links: { live: "https://gamaagostinelli.cl/", repo: "https://github.com/maugos1813/GamaAgostinelli" },
    screensNote: {
      es: "Capturas de la web en producción.",
      en: "Screenshots of the live website.",
      it: "Schermate del sito in produzione.",
    },
    images: [
      { src: asset("/capturas/gamaagostinelli/desk-inicio.jpg"), kind: "desktop", caption: { es: "Portada con la propuesta de valor y la llamada a la acción", en: "Hero with the value proposition and call to action", it: "Apertura con proposta di valore e invito all'azione" } },
      { src: asset("/capturas/gamaagostinelli/mob-inicio.jpg"), kind: "mobile", caption: { es: "La misma portada en el móvil", en: "The same hero on mobile", it: "La stessa apertura da smartphone" } },
      { src: asset("/capturas/gamaagostinelli/desk-portfolio.jpg"), kind: "desktop", caption: { es: "Ejemplos de landings para clínicas, con enlace a cada demo", en: "Sample landings for clinics, each linking to its demo", it: "Esempi di landing per cliniche, con link a ogni demo" } },
      { src: asset("/capturas/gamaagostinelli/desk-comparativa.jpg"), kind: "desktop", caption: { es: "Comparativa entre una web tradicional y una landing optimizada", en: "Comparison between a traditional website and an optimized landing", it: "Confronto tra un sito tradizionale e una landing ottimizzata" } },
      { src: asset("/capturas/gamaagostinelli/desk-contacto.jpg"), kind: "desktop", caption: { es: "Contacto: formulario por email, WhatsApp y datos de contacto", en: "Contact: email form, WhatsApp and contact details", it: "Contatti: modulo via email, WhatsApp e recapiti" } },
    ],
  },
];

export const sideProjects = [
  {
    title: "User Management API",
    description: {
      es: "API REST de usuarios con registro, login, roles (user/admin), rutas protegidas con JWT y documentación interactiva con Swagger.",
      en: "Users REST API with sign-up, login, roles (user/admin), JWT-protected routes and interactive Swagger docs.",
      it: "API REST per utenti con registrazione, login, ruoli (user/admin), rotte protette con JWT e documentazione interattiva con Swagger.",
    },
    stack: ["Node.js", "Express", "MySQL", "JWT", "Bcrypt", "Swagger"],
    image: asset("/swagger.png"),
    demoLink: "https://auth-roles-api-production.up.railway.app/api/docs/",
    repoLink: "https://github.com/maugos1813/auth-roles-api",
  },
  {
    title: { es: "Creador de PDFs", en: "PDF Builder", it: "PDF Builder" },
    description: {
      es: "Une imágenes y varios PDFs en un único documento, con arrastrar y soltar y ordenación de páginas, todo en el navegador.",
      en: "Merges images and multiple PDFs into a single document, with drag and drop and page ordering, all in the browser.",
      it: "Unisce immagini e più PDF in un unico documento, con drag and drop e ordinamento delle pagine, tutto nel browser.",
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
      it: "Negozio di template web organizzati per livello di complessità, con anteprima in tempo reale.",
    },
    stack: ["React", "Tailwind CSS", "React Router"],
    image: asset("/plantillaservices.png"),
    demoLink: "https://maudevtech.netlify.app/",
    repoLink: "https://github.com/maugos1813/Maudev",
  },
];
