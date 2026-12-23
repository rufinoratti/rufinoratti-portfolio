export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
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
  cover: ProjectImage;
  gallery: ProjectImage[];
  context: string;
  work: { title: string; items: string[] };
  details: { title: string; body: string }[];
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
    cover: {
      src: "/proyectos/passnow-panel.webp",
      width: 2000,
      height: 1250,
      alt: "Página para productoras de PassNow con una vista del panel de ventas, ocupación y entradas escaneadas",
      caption: "Presentación del panel para productoras, con datos de ejemplo.",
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
        title: "El dinero va a la cuenta de la productora",
        body: "La recaudación se acredita en la cuenta de Mercado Pago que vincula cada organizador. El cargo de servicio lo paga el comprador, así la productora recibe el precio completo de la entrada.",
      },
      {
        title: "Un QR por entrada",
        body: "Cada entrada tiene su propio código, aunque se compren varias juntas. Si ya fue usado, el sistema lo indica en el control de acceso.",
      },
      {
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
    cover: {
      src: "/proyectos/nomatalk-profes.webp",
      width: 2000,
      height: 1250,
      alt: "Página de Nomatalk para profes con dos pantallas de la aplicación: inicio con agenda y lista de caminatas",
      caption: "Página para profes, con pantallas de la aplicación.",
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
        title: "Búsqueda de guías",
        body: "Los estudiantes filtran por idioma, zona, disponibilidad, precio y especialidad.",
      },
      {
        title: "Solicitudes y agenda",
        body: "Cada guía define sus horarios, duraciones y tarifas. Una caminata se confirma solo cuando acepta la solicitud.",
      },
      {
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
    cover: {
      src: "/proyectos/rematix-app.webp",
      width: 1242,
      height: 776,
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
        title: "Las reglas de puja viven en el servidor",
        body: "Cada oferta debe superar a la actual en al menos un 1% del precio base y, salvo en las categorías oro y platino, no puede excederla en más de un 20%. También se rechaza la oferta de quien ya va ganando.",
      },
      {
        title: "Actualización por consultas periódicas",
        body: "La pantalla del lote consulta las pujas cada segundo y las notificaciones se revisan cada cinco. Es más simple de operar que una conexión persistente, a cambio de hacer más solicitudes.",
      },
      {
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
  link?: { href: string; label: string };
};

export const otherProjects: OtherProject[] = [
  {
    name: "Ratti & Capponi",
    kind: "Sitio para un estudio de arquitectura",
    stack: "React, TypeScript, Tailwind CSS",
    link: { href: "https://ratti-capponi.vercel.app/", label: "Sitio" },
  },
  {
    name: "Adolfina Lorenzetti",
    kind: "Portfolio de diseño de interiores",
    stack: "Next.js, React, Tailwind CSS",
    link: {
      href: "https://github.com/rufinoratti/adolfina-lorenzetti-portfolio",
      label: "Código",
    },
  },
  {
    name: "El Proveedor",
    kind: "Catálogo de vinos con filtros",
    stack: "React, JavaScript, Tailwind CSS",
    link: { href: "https://proveedor-vinos.vercel.app/", label: "Sitio" },
  },
  {
    name: "Florentina Cora",
    kind: "Tienda online de joyería de autor",
    stack: "Tiendanube",
  },
  {
    name: "La Piruca",
    kind: "Tienda online de productos criollos",
    stack: "Tiendanube",
    link: { href: "https://lapiruca3.mitiendanube.com/", label: "Sitio" },
  },
  {
    name: "La Trastienda de Ver",
    kind: "Tienda online multimarca",
    stack: "Tiendanube",
    link: { href: "https://latrastiendadever.mitiendanube.com/", label: "Sitio" },
  },
];
