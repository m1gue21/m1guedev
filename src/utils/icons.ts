export interface TechIconMeta {
  slug: string;
  color: string;
  /** Local SVG path when icon is unavailable on Simple Icons CDN */
  local?: string;
  /** Render as text badge when no Simple Icons slug is available */
  textOnly?: boolean;
}

/** Simple Icons slug + official brand color (hex without #) */
export const techIconMap: Record<string, TechIconMeta> = {
  "Next.js": { slug: "nextdotjs", color: "ffffff" },
  React: { slug: "react", color: "61DAFB" },
  Angular: { slug: "angular", color: "DD0031" },
  TypeScript: { slug: "typescript", color: "3178C6" },
  "Tailwind CSS": { slug: "tailwindcss", color: "06B6D4" },
  Astro: { slug: "astro", color: "FF5D01" },
  "Alpine.js": { slug: "alpinedotjs", color: "8BC0D0" },
  Bootstrap: { slug: "bootstrap", color: "7952B3" },
  "Vue.js": { slug: "vuedotjs", color: "4FC08D" },
  "Nuxt.js": { slug: "nuxtdotjs", color: "00DC82" },
  "Svelte / SvelteKit": { slug: "svelte", color: "FF3E00" },
  "Shadcn UI": { slug: "shadcnui", color: "ffffff" },
  Pinia: { slug: "pinia", color: "FFD859" },
  "Node.js": { slug: "nodedotjs", color: "339933" },
  "Node.js (NestJS)": { slug: "nestjs", color: "E0234E" },
  NestJS: { slug: "nestjs", color: "E0234E" },
  "Go / Golang": { slug: "go", color: "00ADD8" },
  FastAPI: { slug: "fastapi", color: "009688" },
  Django: { slug: "django", color: "092E20" },
  Java: { slug: "openjdk", color: "437291" },
  ".NET Core": { slug: "dotnet", color: "512BD4" },
  Python: { slug: "python", color: "3776AB" },
  PostgreSQL: { slug: "postgresql", color: "4169E1" },
  MongoDB: { slug: "mongodb", color: "47A248" },
  Supabase: { slug: "supabase", color: "3ECF8E" },
  Shopify: { slug: "shopify", color: "7AB55C" },
  "OWASP Top 10": { slug: "", color: "EF4444", textOnly: true },
  "Burp Suite": { slug: "", color: "F97316", textOnly: true },
  "OWASP ZAP": { slug: "", color: "3B82F6", textOnly: true },
  Nmap: { slug: "", color: "06B6D4", textOnly: true },
  Wireshark: { slug: "", color: "1679A7", textOnly: true },
  Liquid: { slug: "", color: "7AB55C", textOnly: true },
  "Shopify CLI": { slug: "", color: "7AB55C", textOnly: true },
  "Storefront API": { slug: "", color: "7AB55C", textOnly: true },
  "Admin API": { slug: "", color: "95BF47", textOnly: true },
  "Theme App Extensions": { slug: "", color: "95BF47", textOnly: true },
  "Headless Commerce": { slug: "", color: "06B6D4", textOnly: true },
  AWS: { slug: "amazonaws", color: "FF9900", local: "/icons/aws.svg" },
  Azure: { slug: "microsoftazure", color: "0078D4", local: "/icons/azure.svg" },
  "Azure DevOps": { slug: "azuredevops", color: "0078D4", local: "/icons/azuredevops.svg" },
  Docker: { slug: "docker", color: "2496ED" },
  Vercel: { slug: "vercel", color: "ffffff" },
  "GitHub Actions": { slug: "githubactions", color: "2088FF" },
  Git: { slug: "git", color: "F05032" },
  "Kubernetes / AKS": { slug: "kubernetes", color: "326CE5" },
  Terraform: { slug: "terraform", color: "7B42BC" },
  Jenkins: { slug: "jenkins", color: "D24939" },
  Prometheus: { slug: "prometheus", color: "E6522C" },
  Grafana: { slug: "grafana", color: "F46800" },
  OpenAI: { slug: "openai", color: "ffffff", local: "/icons/openai.svg" },
  LangChain: { slug: "langchain", color: "1C3C3C" },
  "RAG / Retrieval-Augmented Generation": { slug: "", color: "10B981", textOnly: true },
  PGVector: { slug: "", color: "4169E1", textOnly: true },
  Qdrant: { slug: "qdrant", color: "DC244C" },
  "TanStack Query": { slug: "reactquery", color: "FF4154" },
  Flutter: { slug: "flutter", color: "02569B" },
  Kotlin: { slug: "kotlin", color: "7F52FF" },
  "Spring Boot": { slug: "springboot", color: "6DB33F" },
  Dart: { slug: "dart", color: "0175C2" },
  Zustand: { slug: "zustand", color: "ffffff", local: "/icons/zustand.svg" },
  Jest: { slug: "jest", color: "C21325" },
  Swagger: { slug: "swagger", color: "85EA2D" },
  GitHub: { slug: "github", color: "ffffff" },
  Jira: { slug: "jira", color: "0052CC" },
  Figma: { slug: "figma", color: "F24E1E" },
  "AWS Amplify": { slug: "awsamplify", color: "FF9900" },
  LinkedIn: { slug: "linkedin", color: "0A66C2", local: "/icons/linkedin.svg" },
};

export function getIconUrl(slug: string, color = "ffffff"): string {
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}

export function getTechIcon(name: string): TechIconMeta {
  return techIconMap[name] ?? { slug: "github", color: "ffffff" };
}

export function getTechIconSrc(name: string, variant: "white" | "brand" = "brand"): string | null {
  const icon = getTechIcon(name);
  if (icon.textOnly || !icon.slug) return null;
  if (icon.local) return icon.local;
  const color = variant === "white" ? "ffffff" : icon.color;
  return getIconUrl(icon.slug, color);
}

export function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
