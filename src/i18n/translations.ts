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
  labs: {
    title: string;
    subtitle: string;
    badge: string;
    problemLabel: string;
    evidenceLabel: string;
    fixLabel: string;
    codeLabel: string;
    repoLabel: string;
    note: string;
    items: { title: string; problem: string; evidence: string; fix: string }[];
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
    labels: { problem: string; did: string; result: string };
    items: Record<
      string,
      {
        name: string;
        subtitle: string;
        problem: string;
        did: string;
        result?: string;
        impact: string;
        screenshots?: Record<string, string>;
      }
    >;
  };
  experience: {
    title: string;
    subtitle: string;
    current: string;
    items: Record<
      string,
      { company: string; role: string; impact: string; period: string; duration: string; location: string }
    >;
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
  cv: {
    title: string;
    subtitle: string;
    primaryLabel: string;
    secondaryLabel: string;
    meta: string;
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
      links: ["Security", "Labs", "About", "Skills", "Projects", "Experience", "Contact"],
      cta: "Security review",
    },
    hero: {
      available: "Remote work from Manizales · Serving all of Colombia",
      role: "Software & cybersecurity engineer",
      headline:
        "I find and fix security gaps in websites and APIs.",
      subtitle:
        "Software engineer. Reviews with written authorization and a defined scope.",
      ctaSecurity: "Request a security review",
      ctaProjects: "View labs",
      facts: [
        { value: "4+", label: "Years of experience" },
        { value: "5", label: "Public security labs" },
        { value: "ES · EN", label: "Spanish and English" },
      ],
    },
    security: {
      title: "Security",
      subtitle:
        "Applied security for websites and APIs: find the problem, fix it and confirm it is closed.",
      achievement: {
        badge: "Training",
        title: "Specialization in Virtual Cybersecurity (IBERO), in progress",
        text: "Postgraduate program in cybersecurity at Corporación Universitaria Iberoamericana. My focus is web application security, vulnerability analysis, penetration testing and secure infrastructure, applied to the reviews I offer.",
      },
      reviewTitle: "What I review",
      reviewItems: [
        { title: "Websites and online stores", text: "Content management systems like WordPress, stores and custom-built sites: outdated components, forms, file uploads and exposed files." },
        { title: "Email and domain", text: "SPF, DKIM and DMARC, and protection against impersonation of your domain." },
        { title: "Accounts and access", text: "Weak passwords, two-factor authentication and remote access." },
        { title: "Custom applications and APIs", text: "In Node.js, Python, Java, Go, Kotlin and more: per-resource authorization, sessions, rate limits and error responses." },
        { title: "Server and hosting", text: "PHP and software versions, security headers, HTTPS and permissions." },
        { title: "Dependencies and data exposure", text: "Libraries with known vulnerabilities, excess data in responses and secrets in code." },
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
        name: "Security review",
        priceLabel: "Basic check",
        price: "No cost",
        text: "A non-invasive review of what any visitor sees on your site, with a one-page summary. A full review, with authorized testing, a findings report and a re-test after the fixes, is quoted according to the scope agreed in writing.",
        cta: "Request a security review",
      },
      note: "I only work on my own systems or on clients' systems with their written authorization.",
    },
    labs: {
      title: "Labs",
      subtitle: "Reproducible demonstrations of common flaws and their fixes, with automated tests. Everything runs in local environments with fictional data: no real site was touched.",
      badge: "Published",
      problemLabel: "The problem",
      evidenceLabel: "Evidence",
      fixLabel: "The fix",
      codeLabel: "View code and tests",
      repoLabel: "See all labs on GitHub",
      note: "The code and tests for each lab are public on GitHub.",
      items: [
        {
          title: "Spoofed email: SPF, DKIM and DMARC",
          problem: "Without these records, anyone can send email that looks like it comes from your company.",
          evidence: "The checker flags the sample zone as spoofable (2 high findings, 1 medium) and the fixed one as protected.",
          fix: "Strict SPF, a published DKIM key and DMARC in quarantine with reports.",
        },
        {
          title: "Misconfigured server",
          problem: "A site that announces its versions, sends no security headers and leaves an .env file and a backup accessible.",
          evidence: "10 findings (2 high, 6 medium, 2 low) in the vulnerable version and none in the fixed one.",
          fix: "Block hidden and backup files, send the six headers and stop announcing versions.",
        },
        {
          title: "Reading another user's data through an API",
          problem: "The API checks that you signed in, but not that the invoice is yours: changing the number in the URL returns another customer's invoice.",
          evidence: "A user reads another customer's invoice in the vulnerable version and gets a 403 in the fixed one.",
          fix: "Check on the server, on every request, that the resource belongs to the requester.",
        },
        {
          title: "Weak sign-in and two-factor authentication",
          problem: "With no attempt limit and no second factor, a weak or leaked password is enough to get in.",
          evidence: "30 failed attempts with no lockout in the vulnerable version; lockout on the sixth attempt and a required code in the fixed one.",
          fix: "Attempt limits, a one-time code (TOTP) and a slow hash for passwords.",
        },
        {
          title: "Insecure file upload",
          problem: "A form that accepts any file and name lets someone host pages on your site and write outside the uploads folder.",
          evidence: "The vulnerable version accepts an .html file and a name with ../; the fixed one rejects both.",
          fix: "Allowed-extension list, content check, server-generated file name and a size limit.",
        },
      ],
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
        'Software engineer and founder of FreeAgents. I focus on <span class="highlight-cyan">web application and API security</span>: reviewing, fixing and protecting, while still building custom web, mobile and <span class="highlight-cyan">AI-powered</span> products that are easy to maintain.<br /><br />Currently studying a cybersecurity specialization (2026). Languages: Spanish (native) · English (professional, B2+)',
      highlights: [
        { value: "4+", label: "Years of experience" },
        { value: "2026", label: "Cybersecurity specialization (in progress)" },
        { value: "5", label: "Published security labs" },
      ],
    },
    stack: {
      title: "Skills",
      subtitle: "Security first, then the technologies I use to build modern, scalable applications.",
      categories: {
        security: "Security",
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
      subtitle: "Short cases: the problem, what I did and the result.",
      badge: "Professional project",
      featuredBadge: "Featured case",
      labels: { problem: "Problem", did: "What I did", result: "Result" },
      links: {
        demo: "Live demo",
        github: "GitHub",
        caseStudy: "Case study",
      },
            // TODO: add testimonials and measurable results (with client permission) where `result` is missing.
      items: {
        expensetrack: {
          name: "ExpenseTrack",
          subtitle: "Corporate travel expense platform (own project)",
          problem: "Managing travel expense reports, their approval and spend analysis in a single flow.",
          did: "Built a REST API powering a web app (Next.js), a mobile app (Flutter) and an admin panel. Employees submit reports, managers approve or reject them, and a dashboard shows spend by category and status. Includes AI receipt scanning.",
          result: "3 clients on 1 API, 41 automated tests and CI/CD across 3 repositories.",
          impact: "3 clients · 1 API · 41 tests",
          screenshots: {
            login: "ExpenseTrack sign-in screen",
            dashboard: "ExpenseTrack analytics dashboard",
            admin: "ExpenseTrack admin panel",
          },
        },
        "kevin-jewelry": {
          name: "Kevin Jewelry",
          subtitle: "E-commerce & Internal Management Platform",
          problem: "A jewelry retailer needed a tailored online store and a way to manage its internal operations.",
          did: "Developed a custom Shopify theme and an internal management platform. Built Liquid components, integrated Theme App Extensions, the Storefront API and the Admin API, and optimized load times and the checkout flow.",
          // TODO: measurable result (load time, conversion, sales) and testimonial, with client permission.
          impact: "Private client",
        },
        "gameshop-panel": {
          name: "Sales and admin panel for a digital game store",
          subtitle: "Angular frontend for selling PS4 and PS5 game slots through advisors",
          problem: "The business sells game access as slots on shared accounts, through advisors who sell over WhatsApp, and needed one system to manage games, accounts, slots, customers, advisors and payments.",
          did: "Built the whole frontend with Angular 20, NgRx and Angular Material, with two roles (admin and advisor) and access checked per resource on every route. Connected it to another team's backend through per-module adapters, with a mock server while their endpoints did not exist yet. Built the advisor sales flow and payment confirmation, and the Firebase Auth sign-in, which is ready and waiting to be switched on in the backend.",
          result: "First phase deployed in December 2026; the project is ongoing.",
          impact: "13 merged PRs · 558 automated tests · 2 roles",
        },
        "magic-stars": {
          name: "Magic Stars",
          subtitle: "Logistics Platform",
          problem: "Delivery operations were run on spreadsheets.",
          did: "Designed and built from scratch a platform to coordinate orders and couriers in real time for several companies.",
          result: "Coordinates 20+ couriers and 600+ daily orders.",
          impact: "600+ daily orders",
        },
        freeagentsdev: {
          name: "FreeAgents Soluciones Digitales",
          subtitle: "Custom software and application security (own project)",
          problem: "Small businesses and entrepreneurs who need tailored software and more secure sites.",
          did: "Founded the project and build web apps, e-commerce and AI-powered solutions, and now also review the security of sites and APIs.",
          // TODO: confirm the active-users-per-client figure and add a testimonial.
          result: "Apps in production with 100–500 active users per client.",
          impact: "100–500 users per client",
        },
        umanizales: {
          name: "Universidad de Manizales",
          subtitle: "Mobility Platform",
          problem: "A university needed to manage academic mobility and exchange programs.",
          did: "Led the platform's frontend development and set quality and architecture standards.",
          result: "Serves 300+ students and academic staff.",
          impact: "300+ users",
        },
        "porter-metrics": {
          name: "Porter Metrics",
          subtitle: "Admin Panel (Angular 12 to 16 migration)",
          problem: "The admin panel of a SaaS product was running on an old version of Angular.",
          did: "Took part in the panel's migration from Angular 12 to 16.",
          result: "Better stability and security compliance for a product used by 1,200+ businesses.",
          impact: "1,200+ businesses",
        },
      },
    },
    experience: {
      title: "Experience",
      subtitle: "My professional journey building digital products.",
      current: "Current",
      // TODO: confirm the roles at Magic Stars ("Software Engineer") and Universidad de Manizales ("Frontend Lead").
      items: {
        freeagentsdev: {
          company: "FreeAgents Soluciones Digitales",
          role: "Founder & software engineer, FreeAgents",
          impact:
            "Founded FreeAgents, a small custom development project for small businesses and entrepreneurs: web apps, e-commerce and AI-powered solutions. I now also offer security review and remediation for sites and APIs.",
          period: "Jun 2025 – Present",
          duration: "1 yr 6 mos",
          location: "Manizales · Hybrid",
        },
        "magic-stars": {
          company: "Magic Stars",
          role: "Software Engineer",
          impact:
            "Designed and built a logistics platform from scratch replacing spreadsheet-based operations — enabling real-time coordination of 20+ messengers and 600+ daily orders across multiple companies.",
          period: "Jul 2025 – Jan 2026",
          duration: "7 mos",
          location: "Manizales · Hybrid",
        },
        sinapsis: {
          company: "SINAPSIS",
          role: "Fullstack Engineer",
          impact:
            "Built scalable web apps and backend services using Next.js, React, Node.js (NestJS), and TypeScript; implemented automated test suites (unit + integration) with Jest and React Testing Library; automated CI/CD pipelines with Azure DevOps in an Agile Scrum environment.",
          period: "Dec 2024 – Mar 2025",
          duration: "4 mos",
          location: "Manizales · Remote",
        },
        umanizales: {
          company: "Universidad de Manizales",
          role: "Frontend Lead",
          impact:
            "Led frontend development of a university mobility platform serving 300+ students, managing a team of 2 interns and driving architecture decisions and code quality standards.",
          period: "Sep 2024 – Dec 2024",
          duration: "4 mos",
          location: "Manizales · Hybrid",
        },
        "porter-metrics": {
          company: "Porter Metrics",
          role: "Junior Frontend Developer",
          impact:
            "Contributed to the Angular 12 → 16 migration of the admin panel, improving stability, security compliance and maintainability for a SaaS product used by 1,200+ business clients.",
          period: "Jun 2023 – Jun 2024",
          duration: "1 yr 1 mo",
          location: "Manizales · Hybrid",
        },
      },
    },
    education: {
      title: "Education",
      subtitle: "Academic background and ongoing specialization.",
      inProgress: "In Progress",
      items: {
        cybersecurity: {
          degree: "Specialization in Virtual Cybersecurity",
          institution: "Corporación Universitaria Iberoamericana (IBERO)",
          period: "2026 – In Progress",
          description:
            "Postgraduate program (100% virtual, 2 semesters, 29 credits) on responding to digital security threats and incidents, and on planning, implementing and auditing security protocols. My focus: web application security, vulnerability analysis, penetration testing and secure infrastructure.",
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
    cv: {
      title: "Download my CV",
      subtitle: "My full résumé as a PDF, with links to my projects and security labs.",
      primaryLabel: "Download CV in English (PDF)",
      secondaryLabel: "Descargar CV en español (PDF)",
      meta: "Updated December 2026 · 2 pages · single-column PDF, ATS-friendly",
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
      links: ["Seguridad", "Labs", "Sobre mí", "Habilidades", "Proyectos", "Experiencia", "Contacto"],
      cta: "Revisión de seguridad",
    },
    hero: {
      available: "Trabajo remoto desde Manizales · Atiendo todo Colombia",
      role: "Ingeniero de software y ciberseguridad",
      headline:
        "Encuentro y corrijo fallos de seguridad en sitios web y APIs.",
      subtitle:
        "Ingeniero de software. Reviso con autorización por escrito y alcance definido.",
      ctaSecurity: "Pedir revisión de seguridad",
      ctaProjects: "Ver laboratorios",
      facts: [
        { value: "4+", label: "Años de experiencia" },
        { value: "5", label: "Laboratorios de seguridad públicos" },
        { value: "ES · EN", label: "Español e inglés" },
      ],
    },
    security: {
      title: "Seguridad",
      subtitle:
        "Seguridad aplicada para sitios web y APIs: encontrar el problema, corregirlo y comprobar que quedó cerrado.",
      achievement: {
        badge: "Formación",
        title: "Especialización en Ciberseguridad Virtual (IBERO), en curso",
        text: "Posgrado en ciberseguridad en la Corporación Universitaria Iberoamericana. Mi enfoque es la seguridad de aplicaciones web, el análisis de vulnerabilidades, las pruebas de penetración y la infraestructura segura, aplicado a las revisiones que ofrezco.",
      },
      reviewTitle: "Qué reviso",
      reviewItems: [
        { title: "Sitios web y tiendas en línea", text: "Gestores de contenido como WordPress, tiendas y sitios a la medida: componentes desactualizados, formularios, subida de archivos y archivos expuestos." },
        { title: "Correo y dominio", text: "SPF, DKIM y DMARC, y protección frente a la suplantación de tu dominio." },
        { title: "Cuentas y accesos", text: "Contraseñas débiles, doble factor de autenticación y accesos remotos." },
        { title: "Aplicaciones y APIs a la medida", text: "En Node.js, Python, Java, Go, Kotlin y más: autorización por recurso, sesiones, límites de uso y respuestas de error." },
        { title: "Servidor y hosting", text: "Versiones de PHP y del software, cabeceras de seguridad, HTTPS y permisos." },
        { title: "Dependencias y exposición de datos", text: "Librerías con vulnerabilidades conocidas, datos de más en respuestas y secretos en el código." },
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
        name: "Revisión de seguridad",
        priceLabel: "Chequeo básico",
        price: "Sin costo",
        text: "Revisión no invasiva de lo que cualquier visitante ve en tu sitio, con un resumen de una página. La revisión completa, con pruebas autorizadas, informe de hallazgos y nueva prueba tras las correcciones, se cotiza según el alcance acordado por escrito.",
        cta: "Pedir revisión de seguridad",
      },
      note: "Solo trabajo sobre sistemas propios o de clientes que me autorizan por escrito.",
    },
    labs: {
      title: "Laboratorios",
      subtitle: "Demostraciones propias y reproducibles de fallos comunes y su corrección, con pruebas automáticas. Todo en entornos locales y con datos ficticios: ningún sitio real fue tocado.",
      badge: "Publicado",
      problemLabel: "El problema",
      evidenceLabel: "Evidencia",
      fixLabel: "La corrección",
      codeLabel: "Ver código y pruebas",
      repoLabel: "Ver todos los labs en GitHub",
      note: "El código y las pruebas de cada laboratorio son públicos en GitHub.",
      items: [
        {
          title: "Correo suplantado: SPF, DKIM y DMARC",
          problem: "Sin estos registros, cualquiera puede enviar correos que parecen venir de tu empresa.",
          evidence: "El revisor marca la zona de ejemplo como suplantable (2 hallazgos altos, 1 medio) y la corregida como protegida.",
          fix: "SPF estricto, clave DKIM publicada y DMARC en cuarentena con informes.",
        },
        {
          title: "Servidor mal configurado",
          problem: "Un sitio que anuncia sus versiones, no envía cabeceras de seguridad y deja un .env y un respaldo accesibles.",
          evidence: "10 hallazgos (2 altos, 6 medios, 2 bajos) en la versión vulnerable y ninguno en la corregida.",
          fix: "Bloquear archivos ocultos y de respaldo, enviar las seis cabeceras y dejar de anunciar versiones.",
        },
        {
          title: "Acceso a datos de otro usuario en una API",
          problem: "La API verifica que iniciaste sesión, pero no que la factura sea tuya: cambiar el número en la URL entrega la de otro cliente.",
          evidence: "Una usuaria lee la factura de otro cliente en la versión vulnerable y recibe 403 en la corregida.",
          fix: "Comprobar en el servidor, en cada petición, que el recurso pertenece a quien lo pide.",
        },
        {
          title: "Inicio de sesión débil y doble factor",
          problem: "Sin límite de intentos ni segundo factor, una contraseña débil o filtrada basta para entrar.",
          evidence: "30 intentos fallidos sin bloqueo en la versión vulnerable; bloqueo al sexto intento y código obligatorio en la corregida.",
          fix: "Límite de intentos, código de un solo uso (TOTP) y hash lento para las contraseñas.",
        },
        {
          title: "Subida de archivos insegura",
          problem: "Un formulario que acepta cualquier archivo y nombre permite alojar páginas en tu sitio y escribir fuera de la carpeta de subidas.",
          evidence: "La versión vulnerable acepta un .html y un nombre con ../; la corregida los rechaza.",
          fix: "Lista de extensiones permitidas, revisión del contenido, nombre generado por el servidor y límite de tamaño.",
        },
      ],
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
        'Ingeniero de software y fundador de FreeAgents. Me enfoco en la <span class="highlight-cyan">seguridad de aplicaciones web y APIs</span>: revisar, corregir y proteger, sin dejar el desarrollo a la medida de productos web, móviles y con <span class="highlight-cyan">IA</span> que sean fáciles de mantener.<br /><br />Cursando una especialización en ciberseguridad (2026). Idiomas: Español (nativo) · Inglés (profesional, B2+)',
      highlights: [
        { value: "4+", label: "Años de experiencia" },
        { value: "2026", label: "Especialización en ciberseguridad (en curso)" },
        { value: "5", label: "Laboratorios de seguridad publicados" },
      ],
    },
    stack: {
      title: "Habilidades",
      subtitle: "Primero seguridad, luego las tecnologías que uso para construir aplicaciones modernas y escalables.",
      categories: {
        security: "Seguridad",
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
      subtitle: "Casos cortos: el problema, lo que hice y el resultado.",
      badge: "Proyecto profesional",
      featuredBadge: "Caso destacado",
      labels: { problem: "Problema", did: "Qué hice", result: "Resultado" },
      links: {
        demo: "Demo en vivo",
        github: "GitHub",
        caseStudy: "Caso de estudio",
      },
            // TODO: agregar testimonios y resultados medibles (con permiso del cliente) donde falta `result`.
      items: {
        expensetrack: {
          name: "ExpenseTrack",
          subtitle: "Plataforma de gastos de viaje corporativos (proyecto propio)",
          problem: "Gestionar en un solo flujo los reportes de gastos de viaje, su aprobación y el análisis del gasto.",
          did: "Construí una API REST que alimenta una app web (Next.js), una app móvil (Flutter) y un panel de administración. Los empleados envían reportes, los managers aprueban o rechazan, y un dashboard muestra el gasto por categoría y estado. Incluye escaneo de recibos con IA.",
          result: "3 clientes sobre 1 API, 41 pruebas automatizadas y CI/CD en 3 repositorios.",
          impact: "3 clientes · 1 API · 41 tests",
          screenshots: {
            login: "Pantalla de inicio de sesión de ExpenseTrack",
            dashboard: "Dashboard analítico de ExpenseTrack",
            admin: "Panel de administración de ExpenseTrack",
          },
        },
        "kevin-jewelry": {
          name: "Kevin Jewelry",
          subtitle: "E-commerce y Plataforma de Gestión Interna",
          problem: "Una joyería necesitaba una tienda en línea a su medida y una forma de gestionar su operación interna.",
          did: "Desarrollé un tema Shopify personalizado y una plataforma de gestión interna. Construí componentes en Liquid, integré Theme App Extensions, Storefront API y Admin API, y optimicé los tiempos de carga y el flujo de pago.",
          // TODO: resultado medible (carga, conversión, ventas) y testimonio, con permiso del cliente.
          impact: "Cliente privado",
        },
        "gameshop-panel": {
          name: "Panel de ventas y administración para una tienda de juegos digitales",
          subtitle: "Frontend en Angular para vender cupos de juegos de PS4 y PS5 por medio de asesores",
          problem: "El negocio vende acceso a juegos en cupos de cuentas compartidas, con asesores que venden por WhatsApp, y necesitaba un solo sistema para administrar juegos, cuentas, cupos, clientes, asesores y pagos.",
          did: "Construí todo el frontend con Angular 20, NgRx y Angular Material, con dos roles (administrador y asesor) y acceso por recurso en cada ruta. Lo conecté al backend de otro equipo con adaptadores por módulo y un servidor simulado mientras sus endpoints no existían. Implementé el flujo de venta del asesor y la confirmación de pagos, y el inicio de sesión con Firebase Auth, que está listo y a la espera de activarse en el backend.",
          result: "Primera fase desplegada en diciembre de 2026; el proyecto sigue en curso.",
          impact: "13 PRs fusionados · 558 pruebas automáticas · 2 roles",
        },
        "magic-stars": {
          name: "Magic Stars",
          subtitle: "Plataforma Logística",
          problem: "La operación de entregas se llevaba en hojas de cálculo.",
          did: "Diseñé y construí desde cero una plataforma para coordinar pedidos y mensajeros en tiempo real para varias empresas.",
          result: "Coordina 20+ mensajeros y 600+ pedidos diarios.",
          impact: "600+ pedidos diarios",
        },
        freeagentsdev: {
          name: "FreeAgents Soluciones Digitales",
          subtitle: "Software a la medida y seguridad de aplicaciones (proyecto propio)",
          problem: "Pymes y emprendedores que necesitan software a su medida y sitios más seguros.",
          did: "Fundé el proyecto y desarrollo aplicaciones web, e-commerce y soluciones con IA, y ahora también reviso la seguridad de sitios y APIs.",
          // TODO: confirmar la cifra de usuarios activos por cliente y agregar un testimonio.
          result: "Aplicaciones en producción con 100–500 usuarios activos por cliente.",
          impact: "100–500 usuarios por cliente",
        },
        umanizales: {
          name: "Universidad de Manizales",
          subtitle: "Plataforma de Movilidad",
          problem: "Una universidad necesitaba gestionar la movilidad y los intercambios académicos.",
          did: "Lideré el desarrollo frontend de la plataforma y definí estándares de calidad y arquitectura.",
          result: "Atiende a 300+ estudiantes y personal académico.",
          impact: "300+ usuarios",
        },
        "porter-metrics": {
          name: "Porter Metrics",
          subtitle: "Panel Administrativo (migración Angular 12 a 16)",
          problem: "El panel de administración de un producto SaaS corría en una versión antigua de Angular.",
          did: "Participé en la migración de Angular 12 a 16 del panel.",
          result: "Mejor estabilidad y cumplimiento de seguridad en un producto usado por 1,200+ negocios.",
          impact: "1,200+ negocios",
        },
      },
    },
    experience: {
      title: "Experiencia",
      subtitle: "Mi trayectoria profesional construyendo productos digitales.",
      current: "Actual",
      // TODO: confirmar los cargos de Magic Stars ("Ingeniero de software") y Universidad de Manizales ("Líder frontend").
      items: {
        freeagentsdev: {
          company: "FreeAgents Soluciones Digitales",
          role: "Fundador e ingeniero de software, FreeAgents",
          impact:
            "Fundé FreeAgents, un proyecto pequeño de desarrollo a la medida para pymes y emprendedores: aplicaciones web, e-commerce y soluciones con IA. Ahora sumo revisión y corrección de seguridad de sitios y APIs.",
          period: "Jun 2025 – Actualidad",
          duration: "1 año 6 meses",
          location: "Manizales · Híbrido",
        },
        "magic-stars": {
          company: "Magic Stars",
          role: "Ingeniero de software",
          impact:
            "Diseñé y construí una plataforma logística desde cero reemplazando operaciones manuales — coordinando en tiempo real 20+ mensajeros y 600+ pedidos diarios entre múltiples empresas.",
          period: "Jul 2025 – Ene 2026",
          duration: "7 meses",
          location: "Manizales · Híbrido",
        },
        sinapsis: {
          company: "SINAPSIS",
          role: "Ingeniero fullstack",
          impact:
            "Construí aplicaciones web escalables y servicios backend con Next.js, React, Node.js (NestJS) y TypeScript; implementé suites de pruebas automatizadas (unitarias + integración) con Jest y React Testing Library; automaticé pipelines CI/CD con Azure DevOps en un entorno Agile Scrum.",
          period: "Dic 2024 – Mar 2025",
          duration: "4 meses",
          location: "Manizales · Remoto",
        },
        umanizales: {
          company: "Universidad de Manizales",
          role: "Líder frontend",
          impact:
            "Lideré el frontend de una plataforma universitaria de movilidad para 300+ estudiantes, gestionando 2 practicantes y definiendo decisiones de arquitectura y estándares de calidad.",
          period: "Sep 2024 – Dic 2024",
          duration: "4 meses",
          location: "Manizales · Híbrido",
        },
        "porter-metrics": {
          company: "Porter Metrics",
          role: "Desarrollador frontend junior",
          impact:
            "Contribuí a la migración de Angular 12 → 16 del panel administrativo, mejorando estabilidad, seguridad y mantenibilidad de un producto SaaS usado por 1,200+ empresas clientes.",
          period: "Jun 2023 – Jun 2024",
          duration: "1 año 1 mes",
          location: "Manizales · Híbrido",
        },
      },
    },
    education: {
      title: "Educación",
      subtitle: "Formación académica y especialización en curso.",
      inProgress: "En curso",
      items: {
        cybersecurity: {
          degree: "Especialización en Ciberseguridad Virtual",
          institution: "Corporación Universitaria Iberoamericana (IBERO)",
          period: "2026 – En curso",
          description:
            "Posgrado 100 % virtual de 2 semestres y 29 créditos. Formación para responder a amenazas e incidentes de seguridad digital y para planear, implementar y auditar protocolos de seguridad. Mi enfoque: seguridad de aplicaciones web, análisis de vulnerabilidades, pruebas de penetración e infraestructura segura.",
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
    cv: {
      title: "Descargar mi CV",
      subtitle: "Mi hoja de vida completa en PDF, con enlaces a mis proyectos y laboratorios de seguridad.",
      primaryLabel: "Descargar CV en español (PDF)",
      secondaryLabel: "Download CV in English (PDF)",
      meta: "Actualizado en diciembre de 2026 · 2 páginas · PDF de una columna, compatible con sistemas ATS",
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
