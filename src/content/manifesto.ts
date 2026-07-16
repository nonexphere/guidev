export type ManifestoLocale = {
  title: string;
  subtitle: string;
  pullQuoteHero: string;
  sideQuote: string;
  tocLabel: string;
  principlesLabel: string;
  sections: {
    id: string;
    number: string;
    icon: string;
    title: string;
    body: string;
  }[];
  principles: {
    id: string;
    icon: string;
    title: string;
    description: string;
  }[];
  cta: {
    eyebrow: string;
    description: string;
    actions: { label: string; href: string }[];
  };
};

export const manifestoContent: { pt: ManifestoLocale; en: ManifestoLocale } = {
  pt: {
    title: "Manifesto",
    subtitle:
      "Construímos tecnologia, conhecimento e instituições para gerar impacto real e duradouro no mundo.",
    pullQuoteHero:
      "A tecnologia é neutra. O propósito não. Escolhemos construir para a vida, para a verdade e para o bem comum.",
    sideQuote:
      "Não buscamos crescer por vaidade, mas por serviço. Não buscamos poder, mas impacto. Não seguimos o caminho fácil — construímos o que precisa existir.",
    tocLabel: "Nesta página",
    principlesLabel: "Princípios",
    sections: [
      {
        id: "tecnologia-com-proposito",
        number: "01",
        icon: "/assets/icons/icon-target.png",
        title: "Tecnologia com propósito",
        body: "Criamos soluções que resolvem problemas reais e entregam valor duradouro. Tecnologia é meio, propósito é destino.",
      },
      {
        id: "construir-para-o-mundo-real",
        number: "02",
        icon: "/assets/icons/icon-projects-cube.png",
        title: "Construir para o mundo real",
        body: "Valorizamos o que funciona fora das telas. Nossas ideias ganham vida em produtos, serviços e sistemas que transformam contextos.",
      },
      {
        id: "conhecimento-aberto",
        number: "03",
        icon: "/assets/icons/icon-book-open.png",
        title: "Conhecimento aberto",
        body: "Acreditamos que compartilhar é multiplicar. Produzimos e disponibilizamos conhecimento com generosidade e rigor.",
      },
      {
        id: "sistemas-que-ampliam-a-vida",
        number: "04",
        icon: "/assets/icons/icon-network-nodes.png",
        title: "Sistemas que ampliam a vida",
        body: "Projetamos sistemas escaláveis, éticos e sustentáveis que ampliam capacidades humanas e respeitam os limites do planeta.",
      },
      {
        id: "instituto-e-impacto-humano",
        number: "05",
        icon: "/assets/icons/icon-institute-columns.png",
        title: "Instituto e impacto humano",
        body: "Investimos em educação, ciência e empreendimentos de impacto. Fortalecemos pessoas e instituições que constroem o futuro.",
      },
      {
        id: "paz-dignidade-e-futuro",
        number: "06",
        icon: "/assets/icons/icon-dove.png",
        title: "Paz, dignidade e futuro",
        body: "Colocamos a paz, a dignidade e a liberdade no centro das decisões. Construímos um futuro possível — e desejável — para todos.",
      },
    ],
    principles: [
      {
        id: "verdade",
        icon: "/assets/icons/glyph-star-compass.png",
        title: "Verdade",
        description:
          "Buscamos a verdade com honestidade intelectual e transparência.",
      },
      {
        id: "excelencia",
        icon: "/assets/icons/glyph-laurel.png",
        title: "Excelência",
        description:
          "Elevamos o padrão em cada detalhe. Qualidade é respeito ao futuro.",
      },
      {
        id: "integridade",
        icon: "/assets/icons/glyph-shield.png",
        title: "Integridade",
        description:
          "Agimos com coerência entre o que pensamos, dizemos e fazemos.",
      },
      {
        id: "disciplina",
        icon: "/assets/icons/glyph-hourglass.png",
        title: "Disciplina",
        description:
          "Criamos com foco, constância e profundidade. Disciplina é liberdade.",
      },
      {
        id: "humildade",
        icon: "/assets/icons/glyph-sprout.png",
        title: "Humildade",
        description:
          "O aprendizado é contínuo. Escutamos, evoluímos e servimos ao todo.",
      },
    ],
    cta: {
      eyebrow: "Vamos construir juntos",
      description:
        "Explore mais conteúdos, projetos e iniciativas que colocam este manifesto em prática todos os dias.",
      actions: [
        { label: "Explorar artigos", href: "/artigos" },
        { label: "Conhecer projetos", href: "/projetos" },
        { label: "Ver instituto", href: "/iniciativas" },
      ],
    },
  },
  en: {
    title: "Manifesto",
    subtitle:
      "We build technology, knowledge, and institutions to create real and lasting impact in the world.",
    pullQuoteHero:
      "Technology is neutral. Purpose is not. We choose to build for life, for truth, and for the common good.",
    sideQuote:
      "We do not seek growth for vanity, but for service. Not power, but impact. Not the easy path — we build what must exist.",
    tocLabel: "On this page",
    principlesLabel: "Principles",
    sections: [
      {
        id: "tecnologia-com-proposito",
        number: "01",
        icon: "/assets/icons/icon-target.png",
        title: "Technology with purpose",
        body: "We create solutions that solve real problems and deliver lasting value. Technology is a means; purpose is the destination.",
      },
      {
        id: "construir-para-o-mundo-real",
        number: "02",
        icon: "/assets/icons/icon-projects-cube.png",
        title: "Build for the real world",
        body: "We value what works beyond screens. Ideas become products, services, and systems that transform contexts.",
      },
      {
        id: "conhecimento-aberto",
        number: "03",
        icon: "/assets/icons/icon-book-open.png",
        title: "Open knowledge",
        body: "Sharing multiplies. We produce and share knowledge with generosity and rigor.",
      },
      {
        id: "sistemas-que-ampliam-a-vida",
        number: "04",
        icon: "/assets/icons/icon-network-nodes.png",
        title: "Systems that expand life",
        body: "We design scalable, ethical, sustainable systems that expand human capacity and respect planetary limits.",
      },
      {
        id: "instituto-e-impacto-humano",
        number: "05",
        icon: "/assets/icons/icon-institute-columns.png",
        title: "Institute and human impact",
        body: "We invest in education, science, and impact ventures. We strengthen people and institutions that build the future.",
      },
      {
        id: "paz-dignidade-e-futuro",
        number: "06",
        icon: "/assets/icons/icon-dove.png",
        title: "Peace, dignity, and future",
        body: "We place peace, dignity, and freedom at the center of decisions. We build a possible — and desirable — future for all.",
      },
    ],
    principles: [
      {
        id: "verdade",
        icon: "/assets/icons/glyph-star-compass.png",
        title: "Truth",
        description:
          "We seek truth with intellectual honesty and transparency.",
      },
      {
        id: "excelencia",
        icon: "/assets/icons/glyph-laurel.png",
        title: "Excellence",
        description:
          "We raise the standard in every detail. Quality is respect for the future.",
      },
      {
        id: "integridade",
        icon: "/assets/icons/glyph-shield.png",
        title: "Integrity",
        description:
          "We act with coherence between what we think, say, and do.",
      },
      {
        id: "disciplina",
        icon: "/assets/icons/glyph-hourglass.png",
        title: "Discipline",
        description:
          "We create with focus, constancy, and depth. Discipline is freedom.",
      },
      {
        id: "humildade",
        icon: "/assets/icons/glyph-sprout.png",
        title: "Humility",
        description:
          "Learning is continuous. We listen, evolve, and serve the whole.",
      },
    ],
    cta: {
      eyebrow: "Let's build together",
      description:
        "Explore more content, projects, and initiatives that put this manifesto into practice every day.",
      actions: [
        { label: "Explore articles", href: "/artigos" },
        { label: "View projects", href: "/projetos" },
        { label: "See institute", href: "/iniciativas" },
      ],
    },
  },
};
