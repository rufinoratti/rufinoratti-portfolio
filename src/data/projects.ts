import {
  BadgeCheck,
  CalendarCheck,
  ChartNoAxesColumn,
  QrCode,
  RefreshCw,
  Search,
  ShieldCheck,
  TimerReset,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** Colores del panel de cada proyecto, tomados de su propia identidad. */
export type Tone = {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
};

export type FeaturedProject = {
  slug: string;
  name: string;
  kind: string;
  role: string;
  period?: string;
  summary: string;
  /** Los proyectos sin este texto no aparecen en el CV. */
  cvSummary?: string;
  /** Vacío cuando el stack todavía no está confirmado: la interfaz omite el dato. */
  stack: string[];
  link: { href: string; label: string };
  tone: Tone;
  cover: ProjectImage;
  gallery: ProjectImage[];
  context: string;
  work: { title: string; items: string[] };
  details: { icon: LucideIcon; title: string; body: string }[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "passnow",
    name: "PassNow",
    kind: "Ticketera online",
    role: "Fundador y desarrollador full stack",
    summary:
      "Plataforma para vender y gestionar entradas de eventos: compra con Mercado Pago, tickets con QR, panel para productoras y control de acceso en puerta.",
    cvSummary:
      "Venta y gestión de entradas para eventos, con pagos por Mercado Pago, tickets con QR o código manual y herramientas para productoras, RRPP y operadores de acceso.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Mercado Pago",
      "Resend",
      "Zod",
    ],
    link: { href: "https://www.passnow.com.ar", label: "Visitar passnow.com.ar" },
    tone: {
      background: "#17142b",
      foreground: "#f6f4ff",
      muted: "#b9b3da",
      accent: "#bdb9ff",
    },
    cover: {
      src: "/proyectos/passnow-tablero.webp",
      width: 1520,
      height: 1128,
      alt: "Panel de PassNow con recaudación, entradas vendidas, ocupación, RRPP activos y ritmo de ventas",
      caption: "Panel para productoras, con datos de ejemplo.",
    },
    gallery: [
      {
        src: "/proyectos/passnow-inicio.webp",
        width: 2000,
        height: 1250,
        alt: "Inicio de PassNow con un evento destacado, su fecha y su ubicación",
        caption: "Inicio público con los eventos de la plataforma.",
      },
    ],
    context:
      "Un evento necesita vender entradas, saber cuánto aporta cada vendedor y controlar quién ingresa. PassNow reúne esas tareas en una sola plataforma, con una experiencia distinta para cada persona que participa.",
    work: {
      title: "Qué incluye",
      items: [
        "Exploración de eventos y compra de una o varias entradas.",
        "Entrega de tickets por email y desde el perfil, con QR o código manual.",
        "Panel para productoras con recaudación, ocupación y ventas por tipo de entrada.",
        "Links únicos para medir las ventas de cada RRPP.",
        "Lista de asistentes y validación de entradas para operadores de acceso.",
      ],
    },
    details: [
      {
        icon: Wallet,
        title: "El dinero va a la cuenta de la productora",
        body: "La recaudación se acredita en la cuenta de Mercado Pago que vincula cada organizador. El cargo de servicio lo paga el comprador, así la productora recibe el precio completo de la entrada.",
      },
      {
        icon: QrCode,
        title: "Un QR por entrada",
        body: "Cada entrada tiene su propio código, aunque se compren varias juntas. Si ya fue usado, el sistema lo indica en el control de acceso.",
      },
      {
        icon: ChartNoAxesColumn,
        title: "Métricas a partir de ventas reales",
        body: "El panel calcula sus números con órdenes aprobadas y accesos registrados, y separa la venta directa de la que llega por RRPP.",
      },
    ],
  },
  {
    slug: "nomatalk",
    name: "Nomatalk",
    kind: "Intercambio de idiomas",
    role: "Desarrollador full stack",
    period: "Oct 2026 – Actualidad",
    summary:
      "Aplicación web que conecta a personas que quieren practicar un idioma con profes y hablantes nativos para conversar mientras caminan. Trabajo en su frontend y backend.",
    stack: [],
    link: { href: "https://nomatalk.com.ar", label: "Visitar nomatalk.com.ar" },
    tone: {
      background: "#dfe9c4",
      foreground: "#16301f",
      muted: "#40594a",
      accent: "#2f5f49",
    },
    cover: {
      src: "/proyectos/nomatalk-app.webp",
      width: 1179,
      height: 1047,
      alt: "Dos pantallas de Nomatalk: inicio de un guía con su agenda y lista de caminatas",
      caption: "Inicio de un guía y lista de caminatas.",
    },
    gallery: [
      {
        src: "/proyectos/nomatalk-inicio.webp",
        width: 2000,
        height: 1250,
        alt: "Inicio de Nomatalk con accesos para practicar un idioma y para profesores",
        caption: "Inicio público, con accesos para estudiantes y profes.",
      },
    ],
    context:
      "Nomatalk propone practicar idiomas fuera del aula: una persona elige a su guía, solicita un horario y se encuentran para caminar y conversar. El producto está en beta en Buenos Aires.",
    work: {
      title: "Mi trabajo",
      items: [
        "Desarrollo y mantenimiento de la aplicación, tanto en frontend como en backend.",
        "Implementación de nuevas funcionalidades y mejoras continuas.",
        "Identificación y resolución de errores, y optimización del código.",
        "Análisis de requerimientos y participación en decisiones técnicas.",
      ],
    },
    details: [
      {
        icon: Search,
        title: "Búsqueda de guías",
        body: "Los estudiantes filtran por idioma, zona, disponibilidad, precio y especialidad.",
      },
      {
        icon: CalendarCheck,
        title: "Solicitudes y agenda",
        body: "Cada guía define sus horarios, duraciones y tarifas. Una caminata se confirma solo cuando acepta la solicitud.",
      },
      {
        icon: BadgeCheck,
        title: "Alta y verificación",
        body: "Los guías completan un alta de ocho pasos, con una revisión manual de su identidad y su perfil.",
      },
    ],
  },
  {
    slug: "rematix",
    name: "Rematix",
    kind: "Subastas en vivo",
    role: "Desarrollador full stack, en equipo",
    period: "Abr – Jun 2026",
    summary:
      "Aplicación móvil de subastas con validación de identidad, pujas en vivo, medios de pago y panel de administración. Proyecto universitario en equipo.",
    cvSummary:
      "Aplicación móvil de subastas con pujas en vivo, gestión de usuarios y publicaciones, y panel de administración. Proyecto universitario en equipo.",
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "Supabase"],
    link: {
      href: "https://github.com/rufinoratti/desarrollo-apps",
      label: "Ver código en GitHub",
    },
    tone: {
      background: "#ffd35c",
      foreground: "#1c1608",
      muted: "#5c4a14",
      accent: "#1c1608",
    },
    cover: {
      src: "/proyectos/rematix-app.webp",
      width: 1082,
      height: 730,
      alt: "Tres pantallas de Rematix: bienvenida, inicio con subastas activas y resumen de un lote ganado",
      caption: "Bienvenida, subastas activas y liquidación de un lote ganado.",
    },
    gallery: [],
    context:
      "Rematix cubre el ciclo completo de una subasta: registro, exploración del catálogo, puja y liquidación del lote. Se desarrolló en equipo para la materia Desarrollo de Aplicaciones 1.",
    work: {
      title: "Qué incluye",
      items: [
        "Registro en cuatro pasos, con validación de identidad y medio de pago.",
        "Catálogo por subasta, con búsqueda y filtros.",
        "Pujas en vivo, historial y avisos cuando otra persona supera tu oferta.",
        "Billetera con tarjetas, cuentas bancarias y cheques.",
        "Publicación de artículos propios y panel de administración.",
      ],
    },
    details: [
      {
        icon: ShieldCheck,
        title: "Las reglas de puja viven en el servidor",
        body: "Cada oferta debe superar a la actual en al menos un 1% del precio base y, salvo en las categorías oro y platino, no puede excederla en más de un 20%. También se rechaza la oferta de quien ya va ganando.",
      },
      {
        icon: RefreshCw,
        title: "Actualización por consultas periódicas",
        body: "La pantalla del lote consulta las pujas cada segundo y las notificaciones se revisan cada cinco. Es más simple de operar que una conexión persistente, a cambio de hacer más solicitudes.",
      },
      {
        icon: TimerReset,
        title: "Cierre automático y pruebas",
        body: "Una tarea programada busca cada dos minutos las subastas vencidas y define los ganadores. La API y las pantallas principales tienen pruebas automatizadas.",
      },
    ],
  },
];

export const cvProjects = featuredProjects.filter((project) => project.cvSummary);

export type OtherProject = {
  name: string;
  kind: string;
  stack: string;
  image: string;
  link?: { href: string; label: "Sitio" | "Código" };
};

export const otherProjects: OtherProject[] = [
  {
    name: "Ratti & Capponi",
    image: "/proyectos/ratti-capponi.webp",
    kind: "Sitio para un estudio de arquitectura",
    stack: "React, TypeScript, Tailwind CSS",
    link: { href: "https://ratti-capponi.vercel.app/", label: "Sitio" },
  },
  {
    name: "Adolfina Lorenzetti",
    image: "/proyectos/adolfina-lorenzetti.webp",
    kind: "Portfolio de diseño de interiores",
    stack: "Next.js, React, Tailwind CSS",
    link: {
      href: "https://github.com/rufinoratti/adolfina-lorenzetti-portfolio",
      label: "Código",
    },
  },
  {
    name: "El Proveedor",
    image: "/proyectos/el-proveedor.webp",
    kind: "Catálogo de vinos con filtros",
    stack: "React, JavaScript, Tailwind CSS",
    link: { href: "https://proveedor-vinos.vercel.app/", label: "Sitio" },
  },
  {
    name: "Florentina Cora",
    image: "/proyectos/florentina-cora.webp",
    kind: "Tienda online de joyería de autor",
    stack: "Tiendanube",
  },
  {
    name: "La Piruca",
    image: "/proyectos/la-piruca.webp",
    kind: "Tienda online de productos criollos",
    stack: "Tiendanube",
    link: { href: "https://lapiruca3.mitiendanube.com/", label: "Sitio" },
  },
  {
    name: "La Trastienda de Ver",
    image: "/proyectos/la-trastienda.webp",
    kind: "Tienda online multimarca",
    stack: "Tiendanube",
    link: { href: "https://latrastiendadever.mitiendanube.com/", label: "Sitio" },
  },
];
