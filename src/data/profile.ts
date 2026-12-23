export const siteUrl = "https://rufinoratti-portfolio.vercel.app";

export const cvPdfPath = "/cv/Rufino-Ratti-CV.pdf";

export const profile = {
  name: "Rufino Ratti",
  role: "Desarrollador Full Stack",
  location: "Buenos Aires, Argentina",
  email: "rufinorattiedu@gmail.com",
  github: "https://github.com/rufinoratti",
  linkedin: "https://linkedin.com/in/rufinoratti",
  summary:
    "Desarrollador full stack con formación en Tecnología de la Información y experiencia en aplicaciones web reales. Construyo soluciones de punta a punta, desde interfaces accesibles hasta lógica de negocio, bases de datos e integraciones con servicios externos.",
};

export type Entry = {
  title: string;
  place: string;
  period: string;
  summary?: string;
  points: string[];
};

export const experience: Entry[] = [
  {
    title: "Desarrollador Full Stack",
    place: "Nomatalk · Remoto",
    period: "Oct 2026 – Actualidad",
    summary:
      "Aplicación web para practicar idiomas caminando con profes y hablantes nativos, en beta en Buenos Aires.",
    points: [
      "Desarrollo y mantenimiento del frontend y backend de la aplicación web.",
      "Implementación de funcionalidades, resolución de errores y optimización del código.",
      "Gestión autónoma de tareas, desde el análisis de requerimientos hasta la implementación, y participación en decisiones técnicas.",
    ],
  },
  {
    title: "Desarrollador Frontend Freelance",
    place: "Remoto",
    period: "Jul 2023 – Sep 2026",
    points: [
      "Desarrollo de sitios y aplicaciones responsivas con React, HTML, CSS y Tailwind CSS.",
      "Creación de componentes reutilizables y estructuras de frontend escalables.",
      "Optimización de recursos y tiempos de carga, con foco en usabilidad y accesibilidad.",
    ],
  },
];

export const education: Entry[] = [
  {
    title: "Licenciatura en Gestión de Tecnología de la Información",
    place: "Universidad Argentina de la Empresa (UADE)",
    period: "2023 – Actualidad",
    points: ["Cuarto año. 28 de 40 materias aprobadas."],
  },
];

export const skills = [
  {
    area: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Motion",
    ],
  },
  {
    area: "Backend y datos",
    items: ["Node.js", "Express", "PostgreSQL", "SQL", "Supabase", "Mercado Pago API"],
  },
  { area: "Otros lenguajes", items: ["Python", "Java"] },
  {
    area: "Herramientas",
    items: ["Git", "GitHub", "Vercel", "Postman", "Framer", "Microsoft Office"],
  },
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "A2, lectura técnica" },
];
