export type LibraryType =
  | "artigo"
  | "livro"
  | "nota"
  | "documento"
  | "referencia"
  | "colecao"
  | "projeto"
  | "recurso";

export type LibraryItem = {
  id: string;
  type: LibraryType;
  href: string;
  coverImage?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
  pt: { title: string; excerpt: string; action?: string };
  en: { title: string; excerpt: string; action?: string };
};

export const libraryCategories = [
  { id: "arquitetura", pt: "Arquitetura", en: "Architecture", count: 24 },
  { id: "tecnologia", pt: "Tecnologia", en: "Technology", count: 32 },
  { id: "ia", pt: "Inteligência Artificial", en: "Artificial Intelligence", count: 28 },
  { id: "filosofia", pt: "Filosofia", en: "Philosophy", count: 18 },
  { id: "ciencia", pt: "Ciência", en: "Science", count: 14 },
  { id: "design", pt: "Design", en: "Design", count: 12 },
] as const;

export const libraryCollections = [
  {
    id: "leituras-fundamentais",
    pt: "Leituras Fundamentais",
    en: "Foundational Readings",
    count: 12,
  },
  {
    id: "referencias-ia",
    pt: "Referências de IA",
    en: "AI References",
    count: 18,
  },
  {
    id: "arquitetura-sociedade",
    pt: "Arquitetura e Sociedade",
    en: "Architecture & Society",
    count: 9,
  },
  {
    id: "tecnologia-consciencia",
    pt: "Tecnologia e Consciência",
    en: "Technology & Consciousness",
    count: 15,
  },
] as const;

/** Static curated extras; articles/projects are merged at runtime. */
export const libraryStaticItems: LibraryItem[] = [
  {
    id: "tecnologia-e-consciencia",
    type: "livro",
    href: "/artigos",
    coverImage: "/assets/library/library-featured-books-cube.webp",
    // light twin: library-featured-books-cube-light.webp (ThemeImage auto)
    tags: ["Filosofia", "Tecnologia", "Consciência"],
    category: "filosofia",
    featured: true,
    pt: {
      title: "Tecnologia e consciência",
      excerpt:
        "Uma investigação profunda sobre como a tecnologia molda a percepção humana, a tomada de decisão e o significado da consciência na era digital.",
      action: "Ler agora",
    },
    en: {
      title: "Technology and consciousness",
      excerpt:
        "A deep inquiry into how technology shapes human perception, decision-making, and the meaning of consciousness in the digital age.",
      action: "Read now",
    },
  },
  {
    id: "notas-sobre-arquitetura",
    type: "artigo",
    href: "/artigos",
    category: "arquitetura",
    tags: ["Arquitetura"],
    pt: {
      title: "Notas sobre arquitetura",
      excerpt:
        "Reflexões sobre espaço, forma, função e a experiência humana na arquitetura contemporânea.",
      action: "Ler",
    },
    en: {
      title: "Notes on architecture",
      excerpt:
        "Reflections on space, form, function, and the human experience in contemporary architecture.",
      action: "Read",
    },
  },
  {
    id: "referencias-de-ia",
    type: "referencia",
    href: "/artigos",
    category: "ia",
    tags: ["Inteligência Artificial"],
    pt: {
      title: "Referências de IA",
      excerpt:
        "Uma curadoria de pesquisas, papers e recursos essenciais sobre inteligência artificial e aprendizado de máquina.",
      action: "Explorar",
    },
    en: {
      title: "AI references",
      excerpt:
        "A curated set of research, papers, and essential resources on AI and machine learning.",
      action: "Explore",
    },
  },
  {
    id: "cadernos-de-pesquisa",
    type: "nota",
    href: "/biblioteca",
    category: "ciencia",
    tags: ["Pesquisa"],
    pt: {
      title: "Cadernos de pesquisa",
      excerpt:
        "Anotações, ideias e rascunhos de estudos em andamento sobre tecnologia, sociedade e futuro.",
      action: "Abrir",
    },
    en: {
      title: "Research notebooks",
      excerpt:
        "Notes, ideas, and drafts from ongoing studies on technology, society, and the future.",
      action: "Open",
    },
  },
  {
    id: "leituras-fundamentais",
    type: "colecao",
    href: "/biblioteca",
    category: "filosofia",
    tags: ["Filosofia"],
    pt: {
      title: "Leituras fundamentais",
      excerpt:
        "Obras essenciais que influenciaram minha jornada intelectual e profissional.",
      action: "Explorar",
    },
    en: {
      title: "Foundational readings",
      excerpt:
        "Essential works that shaped my intellectual and professional journey.",
      action: "Explore",
    },
  },
  {
    id: "documentos-do-instituto",
    type: "documento",
    href: "/iniciativas",
    category: "tecnologia",
    tags: ["Instituto"],
    pt: {
      title: "Documentos do instituto",
      excerpt:
        "Relatórios, manifestos e documentos institucionais do Instituto para o Futuro e a Humanidade.",
      action: "Abrir",
    },
    en: {
      title: "Institute documents",
      excerpt:
        "Reports, manifestos, and institutional documents of the Institute for the Future and Humanity.",
      action: "Open",
    },
  },
  {
    id: "design-sistemas-inteligentes",
    type: "livro",
    href: "/artigos",
    category: "tecnologia",
    tags: ["Tecnologia"],
    pt: {
      title: "Design de sistemas inteligentes",
      excerpt:
        "Princípios e práticas para projetar sistemas escaláveis, éticos e centrados no ser humano.",
      action: "Ler",
    },
    en: {
      title: "Designing intelligent systems",
      excerpt:
        "Principles and practices for scalable, ethical, human-centered systems.",
      action: "Read",
    },
  },
  {
    id: "manifesto-nota",
    type: "nota",
    href: "/manifesto",
    category: "filosofia",
    pt: {
      title: "Manifesto",
      excerpt: "Princípios e compromissos que orientam o trabalho.",
      action: "Ler",
    },
    en: {
      title: "Manifesto",
      excerpt: "Principles and commitments that guide the work.",
      action: "Read",
    },
  },
];

export const typeIcons: Record<string, string> = {
  all: "/assets/icons/icon-list.png",
  artigo: "/assets/icons/icon-doc.png",
  livro: "/assets/icons/icon-book-open.png",
  nota: "/assets/icons/icon-note.png",
  documento: "/assets/icons/icon-doc.png",
  referencia: "/assets/icons/icon-link.png",
  colecao: "/assets/icons/icon-bookmark.png",
  projeto: "/assets/icons/projects-cube.png",
  recurso: "/assets/icons/library.png",
};

export const libraryLabels = {
  pt: {
    title: "Biblioteca",
    subtitle:
      "Uma coleção curada de leituras, referências, notas, documentos e materiais de estudo.",
    search: "Buscar por título, tema ou autor...",
    sortRecent: "Mais recentes",
    sortAZ: "A–Z",
    sortType: "Por tipo",
    types: {
      all: "Todos",
      artigo: "Artigos",
      livro: "Livros",
      nota: "Notas",
      documento: "Documentos",
      referencia: "Referências",
      colecao: "Coleções",
      projeto: "Projetos",
      recurso: "Recursos",
    } as Record<string, string>,
    empty: "Nenhum item encontrado.",
    featured: "Destaque",
    allResources: "Todos os recursos",
    categories: "Categorias",
    collections: "Coleções salvas",
    viewAllCategories: "Ver todas as categorias",
    viewAllCollections: "Ver todas as coleções",
    saveTitle: "Salve e organize seu conhecimento",
    saveBody:
      "Crie coleções, marque favoritos e retome suas leituras de onde parou.",
    saveCta: "Criar coleção",
    items: "itens",
  },
  en: {
    title: "Library",
    subtitle:
      "A curated collection of readings, references, notes, documents, and study materials.",
    search: "Search by title, topic, or author...",
    sortRecent: "Most recent",
    sortAZ: "A–Z",
    sortType: "By type",
    types: {
      all: "All",
      artigo: "Articles",
      livro: "Books",
      nota: "Notes",
      documento: "Documents",
      referencia: "References",
      colecao: "Collections",
      projeto: "Projects",
      recurso: "Resources",
    } as Record<string, string>,
    empty: "No items found.",
    featured: "Featured",
    allResources: "All resources",
    categories: "Categories",
    collections: "Saved collections",
    viewAllCategories: "View all categories",
    viewAllCollections: "View all collections",
    saveTitle: "Save and organize your knowledge",
    saveBody:
      "Create collections, bookmark favorites, and resume readings where you left off.",
    saveCta: "Create collection",
    items: "items",
  },
} as const;
