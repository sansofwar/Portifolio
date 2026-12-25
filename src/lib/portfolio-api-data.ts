import {
  buildWhatsAppUrl,
  portfolioConfig,
  type GsSystemItem,
} from "@/config/portfolio";

export type ApiProjectCategory = "gs-group" | "pessoal" | "game";

export interface ApiEndpointDescriptor {
  method: "GET" | "POST";
  path: string;
  description: string;
  queryParams?: string[];
  bodyFields?: string[];
}

export interface ApiProjectItem {
  slug: string;
  name: string;
  subtitle: string;
  category: ApiProjectCategory;
  segment: string;
  origin: "GS Group" | "Autoral" | "Parceria";
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  url: string | null;
  repoUrl: string | null;
}

export const API_SIGNATURE_HEADERS = {
  "X-Signature": "samuel-vitor/raccoon-precision",
  "X-Studio-Craft": "nocturnal-raccoon",
} as const;

export const API_PROJECT_CATEGORIES: readonly ApiProjectCategory[] = [
  "gs-group",
  "pessoal",
  "game",
] as const;

export const API_ENDPOINTS: readonly ApiEndpointDescriptor[] = [
  {
    method: "GET",
    path: "/api/health",
    description: "Status operacional da API, uptime e catálogo de rotas",
  },
  {
    method: "GET",
    path: "/api/profile",
    description: "Perfil real de Samuel Vitor, GS Group, stack e canais de contato",
  },
  {
    method: "GET",
    path: "/api/projects",
    description: "Lista de produtos reais com filtros opcionais",
    queryParams: ["category (gs-group | pessoal | game)", "slug"],
  },
  {
    method: "POST",
    path: "/api/contact",
    description: "Valida contato, gera protocolo MSG-YYYY-NNNN e link de WhatsApp",
    bodyFields: [
      "name",
      "contact (ou email / whatsapp)",
      "message",
      "topic ou subject (opcional)",
    ],
  },
] as const;

const SYSTEM_METADATA: Record<
  GsSystemItem["id"],
  {
    slug: string;
    category: ApiProjectCategory;
    origin: "GS Group" | "Autoral";
    stack: readonly string[];
  }
> = {
  odo: {
    slug: "odo",
    category: "pessoal",
    origin: "Autoral",
    stack: ["Next.js 15", "TypeScript", "Tailwind v4", "Prisma", "Google Gemini API", "PWA"],
  },
  vao: {
    slug: "vao-arquitetura",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GS Design Kit v4"],
  },
  casamare: {
    slug: "casa-mare",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Tailwind CSS"],
  },
  casabaoshan: {
    slug: "casa-baoshan",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GS Design Kit"],
  },
  rumo: {
    slug: "rumo-crm",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  vertice: {
    slug: "vertice-os",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Tailwind CSS"],
  },
  aura: {
    slug: "aura-agenda",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Tailwind CSS"],
  },
  pulso: {
    slug: "pulso-estoque",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Tailwind CSS"],
  },
  norteclima: {
    slug: "norteclima",
    category: "gs-group",
    origin: "GS Group",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Local"],
  },
};

function mapConfigSystem(system: GsSystemItem): ApiProjectItem {
  const meta = SYSTEM_METADATA[system.id];
  return Object.freeze({
    slug: meta.slug,
    name: system.name,
    subtitle: system.subtitle,
    category: meta.category,
    segment: system.segment,
    origin: meta.origin,
    summary: system.painHook,
    highlights: Object.freeze([...system.deliverables]),
    stack: meta.stack,
    url: system.url,
    repoUrl: portfolioConfig.contact.githubUrl,
  });
}

const LAB_PROJECTS: readonly ApiProjectItem[] = Object.freeze([
  Object.freeze({
    slug: "flip-os",
    name: portfolioConfig.lab.flipOs.title,
    subtitle: "Jogo Autoral em Parceria",
    category: "game" as const,
    segment: "Game & Prototipagem",
    origin: "Parceria" as const,
    summary: portfolioConfig.lab.flipOs.description,
    highlights: Object.freeze([...portfolioConfig.lab.flipOs.backstagePoints]),
    stack: Object.freeze([...portfolioConfig.lab.flipOs.tags]),
    url: null,
    repoUrl: null,
  }),
  Object.freeze({
    slug: "gerenciador-vida-php",
    name: portfolioConfig.lab.phpApp.title,
    subtitle: "Produtividade & Anotações em PHP",
    category: "pessoal" as const,
    segment: "Produtividade Pessoal",
    origin: "Autoral" as const,
    summary: portfolioConfig.lab.phpApp.description,
    highlights: Object.freeze([
      "Organização de rotina, tarefas e anotações pessoais em interface direta",
      "Projeto aberto mantido no GitHub",
    ]),
    stack: Object.freeze([...portfolioConfig.lab.phpApp.tags]),
    url: null,
    repoUrl: portfolioConfig.lab.phpApp.repoUrl,
  }),
]);

export const API_PROJECTS: readonly ApiProjectItem[] = Object.freeze([
  ...portfolioConfig.gsGroup.systems.map(mapConfigSystem),
  ...LAB_PROJECTS,
]);

export const API_PROJECTS_BY_SLUG: ReadonlyMap<string, ApiProjectItem> = new Map(
  API_PROJECTS.map((project) => [project.slug, project])
);

export const API_PROJECTS_BY_CATEGORY: ReadonlyMap<
  ApiProjectCategory,
  readonly ApiProjectItem[]
> = new Map(
  API_PROJECT_CATEGORIES.map((category) => [
    category,
    Object.freeze(API_PROJECTS.filter((project) => project.category === category)),
  ])
);

export const API_AVAILABLE_SLUGS: readonly string[] = Object.freeze(
  API_PROJECTS.map((project) => project.slug)
);

export const API_PROFILE = Object.freeze({
  name: portfolioConfig.name,
  monogram: portfolioConfig.monogram,
  role: portfolioConfig.roleShort,
  company: portfolioConfig.company,
  headline: portfolioConfig.seo.title,
  summary: portfolioConfig.seo.description,
  location: "Extremoz / Natal, RN, Brasil",
  signature: "Curiosidade noturna, café passado e código sem atalho.",
  education: Object.freeze({
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "Universidade Estácio",
    status: "Cursando",
  }),
  availability: Object.freeze({
    status: "open_to_work_and_projects",
    label: "Disponível para projetos sob medida pela GS Group e oportunidades em TI",
  }),
  stack: Object.freeze({
    frontend: Object.freeze(["Next.js", "React", "TypeScript", "Tailwind CSS"]),
    backend: Object.freeze([
      "Node.js",
      "Next.js App Router API",
      "Prisma ORM",
      "SQLite",
      "PHP",
    ]),
    aiAndAutomation: Object.freeze([
      "Google Gemini API",
      "OAuth 2.0",
      "Automação de Rotinas",
    ]),
    tools: Object.freeze(["Git", "GitHub", "Vercel"]),
  }),
  contact: Object.freeze({
    whatsapp: portfolioConfig.contact.whatsappDisplay,
    whatsappUrl: portfolioConfig.contact.whatsappUrl,
    email: portfolioConfig.contact.email,
    github: portfolioConfig.contact.githubUrl,
    linkedin: portfolioConfig.contact.linkedinUrl,
  }),
  links: Object.freeze({
    portfolio: portfolioConfig.siteUrl,
    gsGroup: portfolioConfig.gsGroup.siteUrl,
    github: portfolioConfig.contact.githubUrl,
    linkedin: portfolioConfig.contact.linkedinUrl,
  }),
});

export function getApiProjects(): readonly ApiProjectItem[] {
  return API_PROJECTS;
}

export function getApiProfile() {
  return API_PROFILE;
}

export function isApiProjectCategory(value: string): value is ApiProjectCategory {
  return API_PROJECTS_BY_CATEGORY.has(value as ApiProjectCategory);
}

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, maxLength);
}

let protocolCounter = Math.floor(1000 + Math.random() * 8000);

export function generateContactProtocol(): string {
  const year = new Date().getFullYear();
  protocolCounter = protocolCounter >= 9999 ? 1000 : protocolCounter + 1;
  return `MSG-${year}-${String(protocolCounter).padStart(4, "0")}`;
}

export function buildContactWhatsAppUrl(params: {
  protocol: string;
  name: string;
  email: string | null;
  whatsapp: string | null;
  topic: string | null;
  message: string;
}): string {
  const lines = [
    "Olá, Samuel! Enviei uma mensagem pelo seu portfólio.",
    `Protocolo: ${params.protocol}`,
    `Nome: ${params.name}`,
    params.email ? `E-mail: ${params.email}` : null,
    params.whatsapp ? `WhatsApp: ${params.whatsapp}` : null,
    params.topic ? `Assunto: ${params.topic}` : null,
    `Mensagem: ${params.message}`,
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join("\n"));
}
