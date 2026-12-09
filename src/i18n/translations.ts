export type Locale = "en" | "es";

export interface Translations {
  meta: { title: string; description: string; ogImageAlt: string };
  nav: { links: string[] };
  hero: {
    available: string;
    role: string;
    headline: string;
    subtitle: string;
    ctaSecurity: string;
    ctaProjects: string;
    facts: { value: string; label: string }[];
  };
  about: {
    title: string;
    textHtml: string;
    highlights: { value: string; label: string }[];
  };
  stack: {
    title: string;
    subtitle: string;
    categories: Record<string, string>;
  };
  projects: {
    title: string;
    subtitle: string;
    badge: string;
    featuredBadge: string;
    links: { demo: string; github: string; caseStudy: string };
    items: Record<
      string,
      {
        name: string;
        subtitle: string;
        description: string;
        impact: string;
        screenshots?: Record<string, string>;
      }
    >;
  };
  experience: {
    title: string;
    subtitle: string;
    current: string;
    items: Record<string, { company: string; role: string; impact: string }>;
  };
  education: {
    title: string;
    subtitle: string;
    inProgress: string;
    items: Record<
      string,
      {
        degree: string;
        institution: string;
        period?: string;
        description?: string;
      }
    >;
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    linkedin: string;
    github: string;
    whatsapp: string;
    whatsappCta: string;
    whatsappMessage: string;
    response: string;
  };
  footer: { copyright: string; builtWith: string };
}

export const translations: Record<Locale, Translations> = {
  en: {
    meta: {
      title: "Miguel Angel Gallego | Web & API Security · Software Engineer",
      description:
        "Software engineer specialized in web application and API security: I review, fix and protect. Custom development, remote work across Colombia and for international clients.",
      ogImageAlt: "Miguel Angel Gallego — Web & API security, software engineer",
    },
    nav: {
      links: ["About", "Stack", "Projects", "Experience", "Education", "Contact"],
    },
    hero: {
      available: "Remote work from Manizales · Serving all of Colombia",
      role: "Founder & software engineer, FreeAgents",
      headline:
        "Software engineer specialized in web application and API security. I review, fix and protect.",
      subtitle:
        "I help SMBs, agencies and software houses in Colombia find and close security gaps in their sites and APIs, always with written authorization and scope.",
      ctaSecurity: "Request a security review",
      ctaProjects: "View projects",
      facts: [
        { value: "4+", label: "Years of experience" },
        { value: "5th", label: "DragonJarCon 2026 CTF" },
        { value: "ES · EN", label: "Spanish and English" },
      ],
    },
    about: {
      title: "About",
      textHtml:
        'Software Engineer focused on building <span class="highlight-cyan">scalable</span> digital products, modern web applications, and <span class="highlight-cyan">AI-powered</span> solutions. I enjoy understanding business challenges and turning them into reliable, <span class="highlight-cyan">maintainable</span> technical solutions.<br /><br />Languages: Spanish (native) · English (professional, B2+)',
      highlights: [
        { value: "4+", label: "Years of Experience" },
        { value: "50+", label: "Projects Delivered" },
        { value: "1,200+", label: "Businesses Impacted" },
      ],
    },
    stack: {
      title: "Tech Stack",
      subtitle: "Technologies and tools I use to build modern, scalable applications.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        ecommerce: "E-commerce",
        cloud: "Cloud & DevOps",
        ai: "AI",
        mobile: "Mobile",
        tools: "Tools",
      },
    },
    projects: {
      title: "Projects",
      subtitle: "Selected professional projects with real-world impact.",
      badge: "Professional Project",
      featuredBadge: "Featured Case Study",
      links: {
        demo: "Live Demo",
        github: "GitHub",
        caseStudy: "Case Study",
      },
      items: {
        expensetrack: {
          name: "ExpenseTrack",
          subtitle: "Corporate Travel Expense Platform",
          description:
            "Full-stack expense management platform inspired by SAP Concur — one REST API powering web (Next.js), mobile (Flutter), and an admin panel. Employees submit expense reports, managers approve or reject them, and a real-time analytics dashboard tracks spending by category and status. Includes AI receipt scanning, 41 automated tests, and CI/CD across 3 repos.",
          impact: "3 clients · 1 API · 41 tests",
          screenshots: {
            login: "ExpenseTrack login screen",
            dashboard: "ExpenseTrack analytics dashboard",
            admin: "ExpenseTrack admin panel",
          },
        },
        "kevin-jewelry": {
          name: "Kevin Jewelry",
          subtitle: "E-commerce & Internal Management Platform",
          description:
            "Full custom Shopify theme development and internal management platform (Sistema Monarch) for a jewelry retail client. Built advanced Liquid components, integrated Theme App Extensions, Storefront API and Admin API, and optimized load times and checkout flow.",
          impact: "Private client",
        },
        "magic-stars": {
          name: "Magic Stars",
          subtitle: "Logistics Platform",
          description:
            "Real-time logistics and order management platform replacing spreadsheet-based operations, handling 20+ messengers and 600+ daily orders across multiple companies.",
          impact: "600+ daily orders",
        },
        freeagentsdev: {
          name: "Freeagentsdev",
          subtitle: "Custom Software Studio",
          description:
            "Custom web applications, e-commerce platforms, and AI-powered solutions for SMBs and entrepreneurs, serving 100–500 active users per client.",
          impact: "100–500 active users per client",
        },
        umanizales: {
          name: "Universidad de Manizales",
          subtitle: "Mobility Platform",
          description:
            "University academic mobility and exchange management platform serving 300+ students and academic staff.",
          impact: "300+ users",
        },
        "porter-metrics": {
          name: "Porter Metrics",
          subtitle: "Admin Panel",
          description:
            "Led migration from Angular 12 to 16 improving stability and security compliance for a SaaS product used by 1,200+ businesses.",
          impact: "1,200+ businesses",
        },
      },
    },
    experience: {
      title: "Experience",
      subtitle: "My professional journey building digital products.",
      current: "Current",
      items: {
        freeagentsdev: {
          company: "Freeagentsdev",
          role: "Lead Fullstack Engineer",
          impact:
            "Founded and led a 4-developer software studio delivering custom web apps, e-commerce platforms and AI-powered solutions for SMBs with 100–500 active users per client.",
        },
        "magic-stars": {
          company: "Magic Stars",
          role: "Lead Software Engineer",
          impact:
            "Designed and built a logistics platform from scratch replacing spreadsheet-based operations — enabling real-time coordination of 20+ messengers and 600+ daily orders across multiple companies.",
        },
        sinapsis: {
          company: "SINAPSIS",
          role: "Fullstack Engineer",
          impact:
            "Built scalable web apps and backend services using Next.js, React, Node.js (NestJS), and TypeScript; implemented automated test suites (unit + integration) with Jest and React Testing Library; automated CI/CD pipelines with Azure DevOps in an Agile Scrum environment.",
        },
        umanizales: {
          company: "Universidad de Manizales",
          role: "Frontend Lead",
          impact:
            "Led frontend development of a university mobility platform serving 300+ students, managing a team of 2 interns and driving architecture decisions and code quality standards.",
        },
        "porter-metrics": {
          company: "Porter Metrics",
          role: "Junior Frontend Developer",
          impact:
            "Contributed to the Angular 12 → 16 migration of the admin panel, improving stability, security compliance and maintainability for a SaaS product used by 1,200+ business clients.",
        },
      },
    },
    education: {
      title: "Education",
      subtitle: "Academic background and ongoing specialization.",
      inProgress: "In Progress",
      items: {
        cybersecurity: {
          degree: "Cybersecurity Specialization",
          institution: "Universidad Iberoamericana",
          period: "2026 – In Progress",
          description:
            "Focus on web application security, vulnerability analysis, penetration testing, and secure infrastructure.",
        },
        "software-engineering": {
          degree: "B.S. in Software Engineering",
          institution: "Universidad Iberoamericana",
          period: "Graduated",
          description:
            "Software architecture, design patterns, databases, and requirements engineering.",
        },
        sena: {
          degree: "Software Programming Technologist",
          institution: "SENA",
        },
      },
    },
    contact: {
      title: "Let's work together",
      subtitle:
        "Security reviews, fixes and custom development. Remote work across Colombia and for international clients.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      whatsapp: "WhatsApp",
      whatsappCta: "Request a security review on WhatsApp",
      whatsappMessage:
        "Hi Miguel, I saw your portfolio and I'm interested in a security review for my website/API. Can we talk about scope?",
      response: "Response within 24 hours",
    },
    footer: {
      copyright: "Miguel Angel Gallego",
      builtWith: "Built with Astro & Tailwind",
    },
  },
  es: {
    meta: {
      title: "Miguel Ángel Gallego | Seguridad de aplicaciones web y APIs · Ingeniero de software",
      description:
        "Ingeniero de software especializado en seguridad de aplicaciones web y APIs: reviso, corrijo y protejo. Desarrollo a la medida. Trabajo remoto para toda Colombia y clientes internacionales.",
      ogImageAlt: "Miguel Ángel Gallego — Seguridad de aplicaciones web y APIs, ingeniero de software",
    },
    nav: {
      links: ["Sobre mí", "Stack", "Proyectos", "Experiencia", "Educación", "Contacto"],
    },
    hero: {
      available: "Trabajo remoto desde Manizales · Atiendo todo Colombia",
      role: "Fundador e ingeniero de software, FreeAgents",
      headline:
        "Ingeniero de software especializado en seguridad de aplicaciones web y APIs. Reviso, corrijo y protejo.",
      subtitle:
        "Ayudo a pymes, agencias y software houses de Colombia a encontrar y cerrar fallos de seguridad en sus sitios y APIs, siempre con autorización y alcance por escrito.",
      ctaSecurity: "Pedir revisión de seguridad",
      ctaProjects: "Ver proyectos",
      facts: [
        { value: "4+", label: "Años de experiencia" },
        { value: "5.º", label: "CTF DragonJarCon 2026" },
        { value: "ES · EN", label: "Español e inglés" },
      ],
    },
    about: {
      title: "Sobre mí",
      textHtml:
        'Ingeniero de Software enfocado en construir productos digitales <span class="highlight-cyan">escalables</span>, aplicaciones web modernas y soluciones <span class="highlight-cyan">potenciadas por IA</span>. Disfruto entender los desafíos del negocio y convertirlos en soluciones técnicas confiables y <span class="highlight-cyan">mantenibles</span>.<br /><br />Idiomas: Español (nativo) · Inglés (profesional, B2+)',
      highlights: [
        { value: "4+", label: "Años de Experiencia" },
        { value: "50+", label: "Proyectos Entregados" },
        { value: "1,200+", label: "Negocios Impactados" },
      ],
    },
    stack: {
      title: "Stack Tecnológico",
      subtitle: "Tecnologías y herramientas que uso para construir aplicaciones modernas y escalables.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        ecommerce: "E-commerce",
        cloud: "Cloud & DevOps",
        ai: "IA",
        mobile: "Mobile",
        tools: "Herramientas",
      },
    },
    projects: {
      title: "Proyectos",
      subtitle: "Proyectos profesionales seleccionados con impacto real.",
      badge: "Proyecto Profesional",
      featuredBadge: "Case Study Destacado",
      links: {
        demo: "Demo en vivo",
        github: "GitHub",
        caseStudy: "Case Study",
      },
      items: {
        expensetrack: {
          name: "ExpenseTrack",
          subtitle: "Plataforma de Gastos Corporativos de Viaje",
          description:
            "Plataforma full-stack de gestión de gastos inspirada en SAP Concur — una API REST que alimenta web (Next.js), mobile (Flutter) y panel admin. Los empleados envían reportes de gastos, los managers los aprueban o rechazan, y un dashboard analítico en tiempo real muestra el gasto por categoría y estado. Incluye escaneo de recibos con IA, 41 tests automatizados y CI/CD en 3 repos.",
          impact: "3 clientes · 1 API · 41 tests",
          screenshots: {
            login: "Pantalla de login de ExpenseTrack",
            dashboard: "Dashboard analítico de ExpenseTrack",
            admin: "Panel de administración de ExpenseTrack",
          },
        },
        "kevin-jewelry": {
          name: "Kevin Jewelry",
          subtitle: "E-commerce y Plataforma de Gestión Interna",
          description:
            "Desarrollo completo de tema Shopify personalizado y plataforma de gestión interna (Sistema Monarch) para un cliente de joyería retail. Construí componentes avanzados en Liquid, integré Theme App Extensions, Storefront API y Admin API, y optimicé tiempos de carga y el flujo de checkout.",
          impact: "Cliente privado",
        },
        "magic-stars": {
          name: "Magic Stars",
          subtitle: "Plataforma Logística",
          description:
            "Plataforma de logística y gestión de pedidos en tiempo real que reemplazó operaciones basadas en hojas de cálculo, manejando 20+ mensajeros y 600+ pedidos diarios en múltiples empresas.",
          impact: "600+ daily orders",
        },
        freeagentsdev: {
          name: "Freeagentsdev",
          subtitle: "Estudio de Software a Medida",
          description:
            "Aplicaciones web personalizadas, plataformas e-commerce y soluciones con IA para PyMEs y emprendedores, sirviendo 100–500 usuarios activos por cliente.",
          impact: "100–500 active users per client",
        },
        umanizales: {
          name: "Universidad de Manizales",
          subtitle: "Plataforma de Movilidad",
          description:
            "Plataforma de gestión de movilidad académica e intercambios universitarios que sirve a 300+ estudiantes y personal académico.",
          impact: "300+ users",
        },
        "porter-metrics": {
          name: "Porter Metrics",
          subtitle: "Panel Administrativo",
          description:
            "Lideré la migración de Angular 12 a 16 mejorando estabilidad y cumplimiento de seguridad para un producto SaaS usado por 1,200+ negocios.",
          impact: "1,200+ businesses",
        },
      },
    },
    experience: {
      title: "Experiencia",
      subtitle: "Mi trayectoria profesional construyendo productos digitales.",
      current: "Actual",
      items: {
        freeagentsdev: {
          company: "Freeagentsdev",
          role: "Lead Fullstack Engineer",
          impact:
            "Fundé y lideré un estudio de software de 4 desarrolladores entregando aplicaciones web, e-commerce y soluciones con IA para pymes con 100–500 usuarios activos por cliente.",
        },
        "magic-stars": {
          company: "Magic Stars",
          role: "Lead Software Engineer",
          impact:
            "Diseñé y construí una plataforma logística desde cero reemplazando operaciones manuales — coordinando en tiempo real 20+ mensajeros y 600+ pedidos diarios entre múltiples empresas.",
        },
        sinapsis: {
          company: "SINAPSIS",
          role: "Fullstack Engineer",
          impact:
            "Construí aplicaciones web escalables y servicios backend con Next.js, React, Node.js (NestJS) y TypeScript; implementé suites de pruebas automatizadas (unitarias + integración) con Jest y React Testing Library; automatizé pipelines CI/CD con Azure DevOps en un entorno Agile Scrum.",
        },
        umanizales: {
          company: "Universidad de Manizales",
          role: "Frontend Lead",
          impact:
            "Lideré el frontend de una plataforma universitaria de movilidad para 300+ estudiantes, gestionando 2 practicantes y definiendo decisiones de arquitectura y estándares de calidad.",
        },
        "porter-metrics": {
          company: "Porter Metrics",
          role: "Junior Frontend Developer",
          impact:
            "Contribuí a la migración de Angular 12 → 16 del panel administrativo, mejorando estabilidad, seguridad y mantenibilidad de un producto SaaS usado por 1,200+ empresas clientes.",
        },
      },
    },
    education: {
      title: "Educación",
      subtitle: "Formación académica y especialización en curso.",
      inProgress: "En curso",
      items: {
        cybersecurity: {
          degree: "Especialización en Ciberseguridad",
          institution: "Universidad Iberoamericana",
          period: "2026 – En curso",
          description:
            "Enfoque en seguridad de aplicaciones web, análisis de vulnerabilidades, pruebas de penetración e infraestructura segura.",
        },
        "software-engineering": {
          degree: "Ingeniería de Software",
          institution: "Universidad Iberoamericana",
          period: "Graduado",
          description:
            "Arquitectura de software, patrones de diseño, bases de datos e ingeniería de requisitos.",
        },
        sena: {
          degree: "Tecnólogo en Programación de Software",
          institution: "SENA",
        },
      },
    },
    contact: {
      title: "Trabajemos juntos",
      subtitle:
        "Revisión de seguridad, corrección y desarrollo a la medida. Trabajo remoto para toda Colombia y clientes internacionales.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      whatsapp: "WhatsApp",
      whatsappCta: "Pedir revisión de seguridad por WhatsApp",
      whatsappMessage:
        "Hola Miguel, vi tu portafolio y me interesa una revisión de seguridad para mi sitio web/API. ¿Podemos hablar del alcance?",
      response: "Respuesta en menos de 24 horas",
    },
    footer: {
      copyright: "Miguel Angel Gallego",
      builtWith: "Hecho con Astro & Tailwind",
    },
  },
};

export const DEFAULT_LOCALE: Locale = "es";

/** Rutas: español en `/` (por defecto), inglés en `/en/`. */
export function localePath(locale: Locale): string {
  return locale === "es" ? "/" : "/en/";
}
