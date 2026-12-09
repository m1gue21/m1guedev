import { techIconMap } from "../utils/icons";

export interface TechItem {
  name: string;
  slug: string;
  color: string;
  category: string;
  local?: string;
  textOnly?: boolean;
}

function item(name: string, category: string): TechItem {
  const meta = techIconMap[name];
  return {
    name,
    slug: meta.slug,
    color: meta.color,
    category,
    local: meta.local,
    textOnly: meta.textOnly,
  };
}

export const stackCategories = [
  { id: "security", labelKey: "stack.categories.security" },
  { id: "frontend", labelKey: "stack.categories.frontend" },
  { id: "backend", labelKey: "stack.categories.backend" },
  { id: "ecommerce", labelKey: "stack.categories.ecommerce" },
  { id: "cloud", labelKey: "stack.categories.cloud" },
  { id: "ai", labelKey: "stack.categories.ai" },
  { id: "mobile", labelKey: "stack.categories.mobile" },
  { id: "tools", labelKey: "stack.categories.tools" },
];

export const stackItems: TechItem[] = [
  // Security (first)
  // TODO: confirmar con Miguel que estas herramientas/estándares reflejan lo que realmente usa.
  item("OWASP Top 10", "security"),
  item("Burp Suite", "security"),
  item("OWASP ZAP", "security"),
  item("Nmap", "security"),
  item("Wireshark", "security"),
  // Frontend
  item("Next.js", "frontend"),
  item("React", "frontend"),
  item("Vue.js", "frontend"),
  item("Nuxt.js", "frontend"),
  item("Angular", "frontend"),
  item("Svelte / SvelteKit", "frontend"),
  item("TypeScript", "frontend"),
  item("Tailwind CSS", "frontend"),
  item("Shadcn UI", "frontend"),
  item("Astro", "frontend"),
  item("Alpine.js", "frontend"),
  item("Bootstrap", "frontend"),
  item("Zustand", "frontend"),
  item("Pinia", "frontend"),
  // Backend
  item("Node.js", "backend"),
  item("NestJS", "backend"),
  item("Go / Golang", "backend"),
  item("Java", "backend"),
  item("Kotlin", "backend"),
  item("Spring Boot", "backend"),
  item("Python", "backend"),
  item("FastAPI", "backend"),
  item("Django", "backend"),
  item(".NET Core", "backend"),
  item("PostgreSQL", "backend"),
  item("MongoDB", "backend"),
  item("Supabase", "backend"),
  item("Swagger", "backend"),
  // E-commerce
  item("Shopify", "ecommerce"),
  item("Liquid", "ecommerce"),
  item("Shopify CLI", "ecommerce"),
  item("Storefront API", "ecommerce"),
  item("Admin API", "ecommerce"),
  item("Theme App Extensions", "ecommerce"),
  item("Headless Commerce", "ecommerce"),
  // Cloud & DevOps
  item("AWS", "cloud"),
  item("Azure", "cloud"),
  item("Docker", "cloud"),
  item("Kubernetes / AKS", "cloud"),
  item("Terraform", "cloud"),
  item("Vercel", "cloud"),
  item("GitHub Actions", "cloud"),
  item("Jenkins", "cloud"),
  item("Prometheus", "cloud"),
  item("Grafana", "cloud"),
  item("Git", "cloud"),
  item("Azure DevOps", "cloud"),
  // AI
  item("OpenAI", "ai"),
  item("LangChain", "ai"),
  item("RAG / Retrieval-Augmented Generation", "ai"),
  item("PGVector", "ai"),
  item("Qdrant", "ai"),
  // Mobile
  item("Flutter", "mobile"),
  item("Dart", "mobile"),
  item("Kotlin", "mobile"),
  // Tools
  item("Jest", "tools"),
  item("GitHub", "tools"),
  item("Jira", "tools"),
  item("Figma", "tools"),
];
