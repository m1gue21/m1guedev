export interface ExperienceItem {
  id: string;
  stack: string[];
  accentFrom: string;
  accentTo: string;
  glowColor: string;
  isCurrent?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    id: "freeagentsdev",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Docker", "OpenAI"],
    accentFrom: "#3b82f6",
    accentTo: "#8b5cf6",
    glowColor: "139, 92, 246",
    isCurrent: true,
  },
  {
    id: "magic-stars",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Tailwind CSS"],
    accentFrom: "#06b6d4",
    accentTo: "#3b82f6",
    glowColor: "6, 182, 212",
  },
  {
    id: "sinapsis",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js (NestJS)",
      "Tailwind CSS",
      "TanStack Query",
      "Jest",
      "Azure DevOps",
    ],
    accentFrom: "#3b82f6",
    accentTo: "#06b6d4",
    glowColor: "59, 130, 246",
  },
  {
    id: "umanizales",
    stack: ["Astro", "Tailwind CSS", "Alpine.js"],
    accentFrom: "#10b981",
    accentTo: "#06b6d4",
    glowColor: "16, 185, 129",
  },
  {
    id: "porter-metrics",
    stack: ["Angular", "TypeScript", "Tailwind CSS", "AWS Amplify"],
    accentFrom: "#f97316",
    accentTo: "#eab308",
    glowColor: "249, 115, 22",
  },
];
