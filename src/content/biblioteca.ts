export type LibraryItem = {
  id: string;
  type: "artigo" | "projeto" | "nota" | "recurso";
  href: string;
  coverImage?: string;
  pt: { title: string; excerpt: string };
  en: { title: string; excerpt: string };
};

/** Static extras; articles/projects are merged at runtime. */
export const libraryStaticItems: LibraryItem[] = [
  {
    id: "manifesto",
    type: "nota",
    href: "/manifesto",
    pt: {
      title: "Manifesto",
      excerpt: "Princípios e compromissos que orientam o trabalho.",
    },
    en: {
      title: "Manifesto",
      excerpt: "Principles and commitments that guide the work.",
    },
  },
  {
    id: "instituto",
    type: "recurso",
    href: "/iniciativas",
    coverImage: "/assets/initiatives/institute-hero-earth-hands-card.webp",
    pt: {
      title: "Instituto em Construção",
      excerpt: "Visão e frentes da iniciativa de impacto humano.",
    },
    en: {
      title: "Institute Under Construction",
      excerpt: "Vision and fronts of the human-impact initiative.",
    },
  },
];

export const libraryLabels = {
  pt: {
    title: "Biblioteca",
    subtitle:
      "Artigos, projetos, notas e recursos do ecossistema — em um só lugar.",
    search: "Buscar na biblioteca…",
    sortRecent: "Mais recentes",
    sortAZ: "A–Z",
    types: {
      all: "Todos",
      artigo: "Artigos",
      projeto: "Projetos",
      nota: "Notas",
      recurso: "Recursos",
    },
    empty: "Nenhum item encontrado.",
    sidebarTitle: "Tipos",
  },
  en: {
    title: "Library",
    subtitle: "Articles, projects, notes, and resources in one place.",
    search: "Search the library…",
    sortRecent: "Most recent",
    sortAZ: "A–Z",
    types: {
      all: "All",
      artigo: "Articles",
      projeto: "Projects",
      nota: "Notes",
      recurso: "Resources",
    },
    empty: "No items found.",
    sidebarTitle: "Types",
  },
} as const;
