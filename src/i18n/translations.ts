export type Locale = "en" | "es";

export interface Translations {
  meta: { title: string; description: string; ogImageAlt: string };
  nav: { links: string[]; cta: string };
  hero: {
    available: string;
    role: string;
    headline: string;
    subtitle: string;
    ctaSecurity: string;
    ctaProjects: string;
    facts: { value: string; label: string }[];
  };
  security: {
    title: string;
    subtitle: string;
    achievement: { badge: string; title: string; text: string };
    reviewTitle: string;
    reviewItems: { title: string; text: string }[];
    processTitle: string;
    processSteps: { title: string; text: string }[];
    service: { badge: string; name: string; priceLabel: string; price: string; text: string; cta: string };
    note: string;
  };
  report: {
    title: string;
    subtitle: string;
    badge: string;
    docTitle: string;
    meta: { label: string; value: string }[];
    summaryTitle: string;
    tableCaption: string;
    columns: { id: string; finding: string; severity: string; status: string };
    findings: { id: string; title: string; severity: string; status: string }[];
    detailTitle: string;
    detail: { label: string; value: string }[];
    footnote: string;
  };
  research: {
    title: string;
    subtitle: string;
    text: string;
    points: string[];
    note: string;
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
      links: ["Security", "About", "Skills", "Projects", "Experience", "Contact"],
      cta: "Security review",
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
    security: {
      title: "Security",
      subtitle:
        "Applied security for websites and APIs: find the problem, fix it and confirm it is closed.",
      achievement: {
        badge: "Achievement",
        title: "5th place at the DragonJarCon 2026 CTF",
        // TODO: confirm the exact CTF category/format and link to the official result.
        text: "DragonJarCon is a cybersecurity conference organized in Colombia by the DragonJar community. Its CTF (Capture The Flag) is a competition where participants solve security challenges in controlled, authorized environments.",
      },
      reviewTitle: "What I review",
      reviewItems: [
        { title: "Forms", text: "Input validation and error handling." },
        { title: "Authentication and sessions", text: "Sign-in, cookies, account recovery and sign-out." },
        { title: "APIs", text: "Per-resource authorization, rate limits and error responses." },
        { title: "Server configuration", text: "Security headers, HTTPS and permissions." },
        { title: "Dependencies", text: "Libraries with known vulnerabilities and unsupported versions." },
        { title: "Data exposure", text: "Excess data in responses, secrets in code and logs." },
      ],
      processTitle: "How I work",
      processSteps: [
        { title: "Written authorization and scope", text: "Before testing anything, we sign which systems are reviewed, what is allowed and when." },
        { title: "Controlled review", text: "Testing only within the agreed scope, without disrupting your business." },
        { title: "Findings report", text: "Each finding with its impact, priority and how to fix it." },
        { title: "Fix and verification", text: "I apply or support the fixes and confirm the problem is closed." },
      ],
      service: {
        badge: "Service",
        name: "Quick security review",
        priceLabel: "From",
        price: "COP 350,000 per site",
        text: "Review of one website with a findings report and recommendations. The final price depends on the scope agreed in writing.",
        cta: "Request a security review",
      },
      note: "I only work on my own systems or on clients' systems with their written authorization.",
    },
    report: {
      title: "Sample report",
      subtitle: "This is what a findings report looks like. It is a model so you know what you would receive.",
      badge: "Sample · fictional data",
      docTitle: "Security review report — lab web application",
      meta: [
        { label: "System reviewed", value: "Web application in my own lab (not a real client)" },
        { label: "Scope", value: "Site and API of the lab application" },
        { label: "Authorization", value: "Sample authorization document" },
        { label: "Summary", value: "4 findings: 1 high, 2 medium, 1 low" },
      ],
      summaryTitle: "Findings summary",
      tableCaption: "Findings in the sample report",
      columns: { id: "ID", finding: "Finding", severity: "Severity", status: "Status" },
      findings: [
        { id: "F-01", title: "The API returns other users' data when the resource identifier is changed", severity: "High", status: "Fixed and verified" },
        { id: "F-02", title: "Session cookies lack the Secure and HttpOnly attributes", severity: "Medium", status: "Fixed and verified" },
        { id: "F-03", title: "Sign-in does not limit failed attempts", severity: "Medium", status: "Fixed and verified" },
        { id: "F-04", title: "Security headers are missing (CSP, HSTS)", severity: "Low", status: "Fixed and verified" },
      ],
      detailTitle: "Finding F-01 in detail",
      detail: [
        { label: "What happens", value: "The server returns a resource's information without checking that it belongs to the requesting user." },
        { label: "Impact", value: "An authenticated user could see other users' data." },
        { label: "Recommendation", value: "Check on the server, on every request, that the resource belongs to the authenticated user, and respond 403 otherwise." },
        { label: "Verification", value: "Automated tests confirming the 403 response, and a repeat of the review after the fix." },
      ],
      footnote: "Invented report for demonstration purposes. It contains no real client data.",
    },
    research: {
      title: "Research",
      subtitle: "MCP agents in a security lab",
      // TODO: confirm this summary faithfully describes the real work and decide whether to link an article.
      text: "In my own isolated lab with no real data, I explore how AI agents connected through MCP (Model Context Protocol) can support defensive work: organizing findings, drafting and reviewing reports, and confirming that a fix was applied.",
      points: [
        "Only my own lab systems, never third-party targets.",
        "A person reviews and approves every result before it is used.",
        "No client data or real credentials.",
      ],
      note: "I am not publishing technical details of this work yet.",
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
      links: ["Seguridad", "Sobre mí", "Habilidades", "Proyectos", "Experiencia", "Contacto"],
      cta: "Revisión de seguridad",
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
    security: {
      title: "Seguridad",
      subtitle:
        "Seguridad aplicada para sitios web y APIs: encontrar el problema, corregirlo y comprobar que quedó cerrado.",
      achievement: {
        badge: "Logro",
        title: "5.º puesto en el CTF de DragonJarCon 2026",
        // TODO: confirmar nombre exacto de la categoría/modalidad del CTF y enlace al resultado oficial.
        text: "DragonJarCon es un congreso de ciberseguridad organizado en Colombia por la comunidad DragonJar. Su CTF (Capture The Flag) es una competencia donde se resuelven retos de seguridad en entornos controlados y autorizados.",
      },
      reviewTitle: "Qué reviso",
      reviewItems: [
        { title: "Formularios", text: "Validación de entradas y manejo de errores." },
        { title: "Autenticación y sesiones", text: "Inicio de sesión, cookies, recuperación de cuenta y cierre de sesión." },
        { title: "APIs", text: "Autorización por recurso, límites de uso y respuestas de error." },
        { title: "Configuración del servidor", text: "Cabeceras de seguridad, HTTPS y permisos." },
        { title: "Dependencias", text: "Librerías con vulnerabilidades conocidas y versiones sin soporte." },
        { title: "Exposición de datos", text: "Datos de más en respuestas, secretos en el código y registros." },
      ],
      processTitle: "Cómo trabajo",
      processSteps: [
        { title: "Autorización y alcance por escrito", text: "Antes de probar nada se firma qué sistemas se revisan, qué se puede hacer y en qué fechas." },
        { title: "Revisión controlada", text: "Pruebas solo dentro del alcance acordado, sin afectar la operación del negocio." },
        { title: "Informe de hallazgos", text: "Cada hallazgo con su impacto, prioridad y la forma de corregirlo." },
        { title: "Corrección y verificación", text: "Aplico o acompaño las correcciones y compruebo que el problema quedó cerrado." },
      ],
      service: {
        badge: "Servicio",
        name: "Revisión rápida de seguridad",
        priceLabel: "Desde",
        price: "350.000 COP por sitio",
        text: "Revisión de un sitio web con informe de hallazgos y recomendaciones. El precio final depende del alcance acordado por escrito.",
        cta: "Pedir revisión de seguridad",
      },
      note: "Solo trabajo sobre sistemas propios o de clientes que me autorizan por escrito.",
    },
    report: {
      title: "Ejemplo de informe",
      subtitle: "Así se ve un informe de hallazgos. Es un modelo para que sepas qué recibirías.",
      badge: "Ejemplo · datos ficticios",
      docTitle: "Informe de revisión de seguridad — aplicación web de laboratorio",
      meta: [
        { label: "Sistema revisado", value: "Aplicación web de laboratorio propio (no es un cliente real)" },
        { label: "Alcance", value: "Sitio y API de la aplicación de laboratorio" },
        { label: "Autorización", value: "Documento de autorización de ejemplo" },
        { label: "Resumen", value: "4 hallazgos: 1 alta, 2 medias, 1 baja" },
      ],
      summaryTitle: "Resumen de hallazgos",
      tableCaption: "Hallazgos del informe de ejemplo",
      columns: { id: "ID", finding: "Hallazgo", severity: "Severidad", status: "Estado" },
      findings: [
        { id: "H-01", title: "La API entrega datos de otros usuarios si se cambia el identificador del recurso", severity: "Alta", status: "Corregido y verificado" },
        { id: "H-02", title: "Cookies de sesión sin los atributos Secure y HttpOnly", severity: "Media", status: "Corregido y verificado" },
        { id: "H-03", title: "El inicio de sesión no limita los intentos fallidos", severity: "Media", status: "Corregido y verificado" },
        { id: "H-04", title: "Faltan cabeceras de seguridad (CSP, HSTS)", severity: "Baja", status: "Corregido y verificado" },
      ],
      detailTitle: "Detalle del hallazgo H-01",
      detail: [
        { label: "Qué pasa", value: "El servidor responde con la información de un recurso sin comprobar que pertenece al usuario que lo pide." },
        { label: "Impacto", value: "Un usuario autenticado podría ver datos de otros usuarios." },
        { label: "Recomendación", value: "Comprobar en el servidor, en cada petición, que el recurso pertenece al usuario autenticado, y responder 403 en caso contrario." },
        { label: "Verificación", value: "Pruebas automáticas que confirman la respuesta 403 y repetición de la revisión tras la corrección." },
      ],
      footnote: "Informe inventado con fines de demostración. No contiene datos de clientes reales.",
    },
    research: {
      title: "Investigación",
      subtitle: "Agentes MCP en un laboratorio de seguridad",
      // TODO: confirmar que este resumen describe fielmente el trabajo real y decidir si se publica un enlace o artículo.
      text: "En un laboratorio propio, aislado y sin datos reales, exploro cómo los agentes de IA conectados mediante MCP (Model Context Protocol) pueden apoyar el trabajo defensivo: ordenar hallazgos, redactar y revisar informes y comprobar que una corrección quedó aplicada.",
      points: [
        "Solo sistemas propios del laboratorio, nunca objetivos de terceros.",
        "Una persona revisa y aprueba cada resultado antes de usarlo.",
        "Sin datos de clientes ni credenciales reales.",
      ],
      note: "Todavía no publico detalles técnicos de este trabajo.",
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
