import type { Lang } from "../lib/types";

export const ui = {
  pt: {
    nav: {
      home: "Início",
      manifesto: "Manifesto",
      projects: "Projetos",
      articles: "Artigos",
      initiatives: "Instituto",
      library: "Biblioteca",
      contact: "Contato",
    },
    hero: {
      title: "Guilherme Ferreira",
      subtitle: "Tecnologia, Pesquisa e Impacto Real",
      domains: ["Arquitetura", "IA", "Infraestrutura", "Projetos Humanos"],
      description:
        "Construo tecnologia, escrevo ideias e desenvolvo iniciativas que transcendem o digital para gerar transformação real na vida das pessoas. Através de software, conhecimento e sistemas, conecto visão, ciência e propósito para impactar o mundo de forma concreta e duradoura.",
      primaryCta: "Explorar a visão",
      secondaryCta: "Projetos, artigos e iniciativas",
      supporting: "Tecnologia com propósito",
    },
    pillars: {
      manifestoTitle: "Manifesto",
      manifestoDesc:
        "Tecnologia a serviço da humanidade. Propósito, ética e consciência no centro de tudo.",
      projectsTitle: "Projetos",
      projectsDesc:
        "Trabalho técnico e criativo para resolver problemas reais e construir sistemas que importam.",
      articlesTitle: "Artigos",
      articlesDesc:
        "Ensaios, reflexões e escritos sobre tecnologia, sociedade, futuro e civilização.",
      initiativesTitle: "Iniciativas",
      initiativesDesc:
        "Caminho para a criação de um instituto voltado à dignidade humana, ao combate à fome e à cultura de paz.",
      learnMore: "Saiba mais",
    },
    ecosystem: {
      eyebrow: "Ecossistema de",
      title: "ideias e projetos",
      explore: "Explorar",
      readNow: "Ler agora",
      knowVision: "Conhecer visão",
    },
    articles: {
      title: "Artigos",
      subtitle:
        "Ensaios, reflexões e escritos sobre tecnologia, sociedade, IA, arquitetura e futuro.",
      empty: "Nenhum artigo publicado ainda.",
      fallbackNote: "Versão em português (inglês indisponível)",
      back: "Todos os artigos",
      reading: "Artigo",
      searchPlaceholder: "Buscar artigos...",
      sortRecent: "Mais recentes",
      sortOldest: "Mais antigos",
      sortAZ: "A–Z",
      featured: "Destaque",
      readArticle: "Ler artigo",
      loadMore: "Carregar mais artigos",
      inThisArticle: "Neste artigo",
      related: "Artigos relacionados",
      exploreRelatedTitle: "Explorar projetos e iniciativas relacionadas",
      exploreRelatedDesc:
        "Conheça projetos, artigos e iniciativas que traduzem propósito em soluções reais.",
      exploreRelatedCta: "Ver projetos e iniciativas",
      author: "Guilherme Ferreira",
    },
    manifesto: {
      loading: "Carregando manifesto…",
    },
    contact: {
      loading: "Carregando contato…",
      email: "E-mail",
      links: "Links",
    },
    common: {
      loading: "Carregando…",
      error: "Algo deu errado.",
      retry: "Tentar de novo",
      underConstruction: "Em construção",
      backHome: "Voltar ao início",
    },
    footer: {
      copyright: "© 2026 Guilherme Ferreira. Todos os direitos reservados.",
    },
    lang: {
      pt: "PT",
      en: "EN",
      label: "Idioma",
    },
  },
  en: {
    nav: {
      home: "Home",
      manifesto: "Manifesto",
      projects: "Projects",
      articles: "Articles",
      initiatives: "Institute",
      library: "Library",
      contact: "Contact",
    },
    hero: {
      title: "Guilherme Ferreira",
      subtitle: "Technology, Research, and Real Impact",
      domains: ["Architecture", "AI", "Infrastructure", "Human Projects"],
      description:
        "I build technology, write ideas, and develop initiatives that go beyond the digital to create real transformation in people's lives. Through software, knowledge, and systems, I connect vision, science, and purpose to impact the world in concrete and lasting ways.",
      primaryCta: "Explore the vision",
      secondaryCta: "Projects, articles, and initiatives",
      supporting: "Technology with purpose",
    },
    pillars: {
      manifestoTitle: "Manifesto",
      manifestoDesc:
        "Technology in service of humanity. Purpose, ethics, and conscience at the center of everything.",
      projectsTitle: "Projects",
      projectsDesc:
        "Technical and creative work to solve real problems and build systems that matter.",
      articlesTitle: "Articles",
      articlesDesc:
        "Essays, reflections, and writing on technology, society, the future, and civilization.",
      initiativesTitle: "Initiatives",
      initiativesDesc:
        "A path toward an institute focused on human dignity, fighting hunger, and a culture of peace.",
      learnMore: "Learn more",
    },
    ecosystem: {
      eyebrow: "Ecosystem of",
      title: "ideas and projects",
      explore: "Explore",
      readNow: "Read now",
      knowVision: "Discover the vision",
    },
    articles: {
      title: "Articles",
      subtitle:
        "Essays and reflections on technology, society, AI, architecture, and the future.",
      empty: "No published articles yet.",
      fallbackNote: "Portuguese version (English unavailable)",
      back: "All articles",
      reading: "Article",
      searchPlaceholder: "Search articles...",
      sortRecent: "Most recent",
      sortOldest: "Oldest",
      sortAZ: "A–Z",
      featured: "Featured",
      readArticle: "Read article",
      loadMore: "Load more articles",
      inThisArticle: "In this article",
      related: "Related articles",
      exploreRelatedTitle: "Explore related projects and initiatives",
      exploreRelatedDesc:
        "Discover projects, articles, and initiatives that turn purpose into real solutions.",
      exploreRelatedCta: "View projects and initiatives",
      author: "Guilherme Ferreira",
    },
    manifesto: {
      loading: "Loading manifesto…",
    },
    contact: {
      loading: "Loading contact…",
      email: "Email",
      links: "Links",
    },
    common: {
      loading: "Loading…",
      error: "Something went wrong.",
      retry: "Try again",
      underConstruction: "Under construction",
      backHome: "Back to home",
    },
    footer: {
      copyright: "© 2026 Guilherme Ferreira. All rights reserved.",
    },
    lang: {
      pt: "PT",
      en: "EN",
      label: "Language",
    },
  },
} as const;

export type UiDict = (typeof ui)[Lang];

export function getUi(lang: Lang): UiDict {
  return ui[lang];
}
