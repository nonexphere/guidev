export type ProjectLocale = {
  title: string;
  summary: string;
  description: string;
  body: string;
};

export type Project = {
  slug: string;
  status: "active" | "building" | "research";
  category: string;
  categories: string[];
  featured: boolean;
  coverImage: string;
  /** Light cover when present; ThemeImage also auto-derives `-light` from coverImage */
  coverImageLight?: string;
  tech: string[];
  links: { label: string; href: string }[];
  pt: ProjectLocale;
  en: ProjectLocale;
};

export const projects: Project[] = [
  {
    slug: "laboratorio-de-ia",
    status: "research",
    category: "IA",
    categories: ["IA", "Pesquisa"],
    featured: true,
    coverImage: "/assets/projects/project-featured-ai-lab.webp",
    // Interim proxy (card AI lab light) until OTI delivers project-featured-ai-lab-light.webp
    coverImageLight: "/assets/images/card-ai-lab-light.webp",
    tech: ["Python", "TypeScript", "LLMs", "RAG"],
    links: [{ label: "Artigos", href: "/artigos" }],
    pt: {
      title: "Laboratório de IA",
      summary:
        "Pesquisa aplicada, protótipos e sistemas inteligentes que aprendem, adaptam e geram valor real.",
      description:
        "Um espaço de experimentação para modelos, agentes e pipelines de dados com ética e utilidade prática.",
      body: `## Visão

Conectar pesquisa e engenharia para entregar inteligência artificial com propósito.

## O que construímos

- Protótipos de agentes e fluxos de RAG
- Avaliação de qualidade e segurança
- Integração com produtos reais

## Status

Em pesquisa ativa e iterações contínuas.
`,
    },
    en: {
      title: "AI Lab",
      summary:
        "Applied research, prototypes, and intelligent systems that learn and create real value.",
      description:
        "An experimentation space for models, agents, and data pipelines with ethics and practical utility.",
      body: `## Vision\n\nConnect research and engineering for purpose-driven AI.\n\n## Status\n\nActive research and continuous iteration.\n`,
    },
  },
  {
    slug: "arquiteturas-para-escala",
    status: "active",
    category: "Arquitetura",
    categories: ["Arquitetura", "Infraestrutura"],
    featured: false,
    coverImage: "/assets/projects/project-card-servers.webp",
    coverImageLight: "/assets/projects/project-card-servers-light.webp",
    tech: ["Cloud", "Kubernetes", "Postgres", "Observability"],
    links: [],
    pt: {
      title: "Arquiteturas para Escala",
      summary:
        "Soluções robustas em software, infraestrutura e dados para impacto em grande escala.",
      description:
        "Projetos de sistemas confiáveis, observáveis e preparados para crescimento.",
      body: `## Objetivo\n\nSustentar impacto com segurança e clareza.\n\n## Pilares\n\n- Confiabilidade\n- Observabilidade\n- Evolução contínua\n`,
    },
    en: {
      title: "Architectures for Scale",
      summary: "Robust software, infrastructure, and data systems for large-scale impact.",
      description: "Reliable, observable systems designed to grow.",
      body: `## Goal\n\nSustain impact with safety and clarity.\n`,
    },
  },
  {
    slug: "cadernos-e-sistemas-de-conhecimento",
    status: "active",
    category: "Conhecimento",
    categories: ["Conhecimento", "Produto"],
    featured: false,
    coverImage: "/assets/projects/note-quill-geometry.webp",
    // Interim proxy until OTI delivers note-quill-geometry-light.webp
    coverImageLight: "/assets/images/card-notebooks-articles-light.webp",
    tech: ["MDX", "Search", "Editorial"],
    links: [{ label: "Biblioteca", href: "/biblioteca" }],
    pt: {
      title: "Cadernos & Sistemas de Conhecimento",
      summary:
        "Ferramentas e práticas para transformar estudo em resultados concretos.",
      description: "Do caderno ao sistema — conhecimento aplicado e organizado.",
      body: `## Ideia\n\nConhecimento só importa quando circula e se aplica.\n`,
    },
    en: {
      title: "Notebooks & Knowledge Systems",
      summary: "Tools and practices to turn study into concrete results.",
      description: "From notebook to system — applied knowledge.",
      body: `## Idea\n\nKnowledge only matters when it circulates and is applied.\n`,
    },
  },
  {
    slug: "instituto-em-construcao",
    status: "building",
    category: "Impacto",
    categories: ["Impacto", "Instituto"],
    featured: false,
    coverImage: "/assets/initiatives/institute-hero-earth-hands-card.webp",
    coverImageLight:
      "/assets/initiatives/institute-hero-earth-hands-card-light.webp",
    tech: ["Educação", "Tecnologia social"],
    links: [{ label: "Iniciativas", href: "/iniciativas" }],
    pt: {
      title: "Instituto em Construção",
      summary:
        "Iniciativa humanitária em formação para dignidade, combate à fome e cultura de paz.",
      description: "Do manifesto à prática institucional.",
      body: `## Missão\n\nTransformar conhecimento e tecnologia em impacto social duradouro.\n`,
    },
    en: {
      title: "Institute Under Construction",
      summary:
        "A humanitarian initiative in formation for dignity, fighting hunger, and a culture of peace.",
      description: "From manifesto to institutional practice.",
      body: `## Mission\n\nTurn knowledge and technology into lasting social impact.\n`,
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug) || null;
}
