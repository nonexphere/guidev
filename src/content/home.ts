export const siteMeta = {
  title: "Guilherme Ferreira — Tecnologia, Pesquisa e Impacto Real",
  description:
    "Tecnologia, pesquisa, artigos, projetos e iniciativas orientadas a gerar impacto real na vida das pessoas.",
  domain: "guilhermeferreira.dev",
};

export const navItems = [
  { label: "Início", href: "/" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Projetos", href: "/projetos" },
  { label: "Artigos", href: "/artigos" },
  { label: "Iniciativas", href: "/iniciativas" },
  { label: "Contato", href: "/contato" },
] as const;

export const hero = {
  title: "Guilherme Ferreira",
  subtitle: "Tecnologia, Pesquisa e Impacto Real",
  domains: ["Arquitetura", "IA", "Infraestrutura", "Projetos Humanos"],
  description:
    "Construo tecnologia, escrevo ideias e desenvolvo iniciativas que transcendem o digital para gerar transformação real na vida das pessoas. Através de software, conhecimento e sistemas, conecto visão, ciência e propósito para impactar o mundo de forma concreta e duradoura.",
  primaryCta: {
    label: "Explorar a visão",
    href: "/manifesto",
    icon: "/assets/icons/compass.png",
  },
  secondaryCta: {
    label: "Projetos, artigos e iniciativas",
    href: "/ecossistema",
    icon: "/assets/icons/library.png",
  },
  supporting: "Tecnologia com propósito",
};

export const pillars = [
  {
    id: "manifesto",
    icon: "/assets/icons/compass.png",
    title: "Manifesto",
    description:
      "Tecnologia a serviço da humanidade. Propósito, ética e consciência no centro de tudo.",
    href: "/manifesto",
  },
  {
    id: "projects",
    icon: "/assets/icons/projects-cube.png",
    title: "Projetos",
    description:
      "Trabalho técnico e criativo para resolver problemas reais e construir sistemas que importam.",
    href: "/projetos",
  },
  {
    id: "articles",
    icon: "/assets/icons/articles-quill.png",
    title: "Artigos",
    description:
      "Ensaios, reflexões e escritos sobre tecnologia, sociedade, futuro e civilização.",
    href: "/artigos",
  },
  {
    id: "initiatives",
    icon: "/assets/icons/initiatives-hands.png",
    title: "Iniciativas",
    description:
      "Caminho para a criação de um instituto voltado à dignidade humana, ao combate à fome e à cultura de paz.",
    href: "/iniciativas",
  },
] as const;

export const ecosystem = {
  eyebrow: "Ecossistema de",
  title: "ideias e projetos",
  cards: [
    {
      id: "ai-lab",
      category: "Pesquisa",
      image: "/assets/images/card-ai-lab.webp",
      imageMobile: "/assets/images/card-ai-lab-mobile.webp",
      /** Preferred under light theme when file exists (LA-003); onError → image */
      imageLight: "/assets/images/card-ai-lab-light.webp",
      imageLightMobile: "/assets/images/card-ai-lab-light-mobile.webp",
      imageAlt: "Representação abstrata de uma rede neural iluminada",
      title: "Laboratório de IA",
      description:
        "Pesquisa aplicada, protótipos e sistemas inteligentes que aprendem, adaptam e geram valor real para pessoas e organizações.",
      descriptionMobile: "Pesquisa aplicada e sistemas inteligentes.",
      actionLabel: "Explorar",
      href: "/laboratorio",
    },
    {
      id: "scale-architectures",
      category: "Arquitetura",
      image: "/assets/images/card-scale-architecture.webp",
      imageMobile: "/assets/images/card-scale-architecture-mobile.webp",
      imageLight: "/assets/images/card-scale-architecture-light.webp",
      imageLightMobile:
        "/assets/images/card-scale-architecture-light-mobile.webp",
      imageAlt: "Infraestrutura tecnológica e servidores em ambiente escuro",
      title: "Arquiteturas para Escala",
      description:
        "Soluções robustas em software, infraestrutura e dados para sustentar impacto em grande escala com segurança e confiabilidade.",
      descriptionMobile: "Sistemas, infraestrutura e projetos robustos.",
      actionLabel: "Explorar",
      href: "/arquiteturas",
    },
    {
      id: "notebooks-articles",
      category: "Conhecimento",
      image: "/assets/images/card-notebooks-articles.webp",
      imageMobile: "/assets/images/card-notebooks-articles-mobile.webp",
      imageLight: "/assets/images/card-notebooks-articles-light.webp",
      imageLightMobile:
        "/assets/images/card-notebooks-articles-light-mobile.webp",
      imageAlt: "Livro aberto, caderno e vela sobre uma mesa escura",
      title: "Cadernos & Artigos",
      description:
        "Coleção de ensaios, estudos e reflexões sobre tecnologia, ética, sociedade e o futuro que estamos construindo.",
      descriptionMobile: "Ensaios sobre tecnologia e sociedade.",
      actionLabel: "Ler agora",
      href: "/artigos",
    },
    {
      id: "institute",
      category: "Impacto humano",
      image: "/assets/images/card-institute-world.webp",
      imageMobile: "/assets/images/card-institute-world-mobile.webp",
      imageLight: "/assets/images/card-institute-world-light.webp",
      imageLightMobile: "/assets/images/card-institute-world-light-mobile.webp",
      imageAlt: "Mãos segurando o planeta Terra",
      title: "Instituto em Construção",
      description:
        "Uma iniciativa humanitária em formação para combater a fome, promover dignidade humana e cultivar uma cultura de paz.",
      descriptionMobile: "Iniciativa humanitária em formação.",
      actionLabel: "Conhecer visão",
      href: "/instituto",
    },
  ],
} as const;

export const quickNav = [
  {
    label: "Pesquisa",
    icon: "/assets/icons/research.png",
    href: "/pesquisa",
  },
  {
    label: "Artigos",
    icon: "/assets/icons/quill-nav.png",
    href: "/artigos",
  },
  {
    label: "Projetos",
    icon: "/assets/icons/projects-nav.png",
    href: "/projetos",
  },
  {
    label: "Instituto",
    icon: "/assets/icons/institute.png",
    href: "/instituto",
  },
  {
    label: "Biblioteca",
    icon: "/assets/icons/book-nav.png",
    href: "/biblioteca",
  },
  {
    label: "Contato",
    icon: "/assets/icons/contact-small.png",
    href: "/contato",
  },
] as const;

export const footer = {
  copyright: "© 2026 Guilherme Ferreira. Todos os direitos reservados.",
};

export const placeholderPages: Record<
  string,
  { title: string; summary: string }
> = {
  manifesto: {
    title: "Manifesto",
    summary:
      "Tecnologia a serviço da humanidade. Propósito, ética e consciência no centro de tudo que construímos.",
  },
  projetos: {
    title: "Projetos",
    summary:
      "Trabalho técnico e criativo para resolver problemas reais e construir sistemas que importam.",
  },
  artigos: {
    title: "Artigos",
    summary:
      "Ensaios, reflexões e escritos sobre tecnologia, sociedade, futuro e civilização.",
  },
  iniciativas: {
    title: "Iniciativas",
    summary:
      "Caminhos institucionais e humanos para impacto duradouro além do software.",
  },
  contato: {
    title: "Contato",
    summary:
      "Parcerias, projetos e conversas sobre tecnologia com propósito.",
  },
  laboratorio: {
    title: "Laboratório de IA",
    summary:
      "Pesquisa aplicada, protótipos e sistemas inteligentes com valor real.",
  },
  arquiteturas: {
    title: "Arquiteturas para Escala",
    summary:
      "Software, infraestrutura e dados para impacto em grande escala.",
  },
  instituto: {
    title: "Instituto em Construção",
    summary:
      "Iniciativa humanitária em formação: dignidade, combate à fome e cultura de paz.",
  },
  biblioteca: {
    title: "Biblioteca",
    summary: "Coleção de referências, estudos e materiais em curadoria.",
  },
  pesquisa: {
    title: "Pesquisa",
    summary: "Linhas de investigação em IA, sistemas e impacto humano.",
  },
  ecossistema: {
    title: "Ecossistema",
    summary:
      "Projetos, artigos e iniciativas que formam um único corpo de trabalho.",
  },
};
