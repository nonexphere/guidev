import type {
  ArticleDoc,
  ArticleIndexItem,
  ArticlesIndex,
  ContactDoc,
  Env,
  LocalizedArticleFields,
  ManifestoDoc,
} from "../types";

export const KEYS = {
  manifesto: "manifesto",
  contact: "contact",
  articlesIndex: "articles:index",
  article: (slug: string) => `article:${slug}`,
  seedVersion: "seed:version",
} as const;

const SEED_VERSION = "articles-v3-data2";

export function defaultManifesto(): ManifestoDoc {
  const now = new Date().toISOString();
  return {
    updatedAt: now,
    pt: {
      title: "Manifesto",
      body: `## Tecnologia a serviço da humanidade

Propósito, ética e consciência no centro de tudo que construímos.

Construo tecnologia, escrevo ideias e desenvolvo iniciativas que transcendem o digital para gerar transformação real na vida das pessoas.

### Princípios

1. **Propósito antes de escala**
2. **Ética na arquitetura**
3. **Conhecimento compartilhado**
4. **Impacto real**

*Tecnologia com propósito.*
`,
    },
    en: {
      title: "Manifesto",
      body: `## Technology in service of humanity

Purpose, ethics, and conscience at the center of everything we build.

### Principles

1. **Purpose before scale**
2. **Ethics in architecture**
3. **Shared knowledge**
4. **Real impact**

*Technology with purpose.*
`,
    },
  };
}

export function defaultContact(): ContactDoc {
  const now = new Date().toISOString();
  return {
    updatedAt: now,
    pt: {
      title: "Contato",
      intro:
        "Parcerias, projetos e conversas sobre tecnologia com propósito. Escreva quando fizer sentido.",
      email: "contato@guilhermeferreira.dev",
      links: [{ label: "GitHub", href: "https://github.com/nonexphere" }],
    },
    en: {
      title: "Contact",
      intro:
        "Partnerships, projects, and conversations about technology with purpose.",
      email: "contato@guilhermeferreira.dev",
      links: [{ label: "GitHub", href: "https://github.com/nonexphere" }],
    },
  };
}

export function defaultArticlesIndex(): ArticlesIndex {
  return { items: [] };
}

function fields(
  title: string,
  excerpt: string,
  lead: string,
  body: string,
  pullQuote = "",
): LocalizedArticleFields {
  return { title, excerpt, lead, body, pullQuote };
}

function article(
  partial: Omit<ArticleDoc, "pt" | "en" | "updatedAt" | "tags" | "author"> & {
    pt: LocalizedArticleFields;
    en: LocalizedArticleFields;
    tags?: string[];
    author?: string;
  },
): ArticleDoc {
  return {
    tags: partial.tags || [],
    author: partial.author || "Guilherme Ferreira",
    updatedAt: partial.publishedAt || new Date().toISOString(),
    ...partial,
  };
}

export function sampleArticles(): ArticleDoc[] {
  const a = (iso: string) => iso;
  return [
    article({
      slug: "tecnologia-com-proposito",
      status: "published",
      featured: true,
      category: "Tecnologia",
      categories: ["Tecnologia"],
      coverImage: "/assets/articles/covers/article-cover-purpose-horizon.webp",
      readingTimeMinutes: 8,
      publishedAt: a("2025-05-15T12:00:00.000Z"),
      pt: fields(
        "Tecnologia com propósito",
        "Reflexões sobre como a tecnologia pode servir à vida real, fortalecer comunidades e gerar valor duradouro quando alinhada a princípios e a um propósito claro.",
        "A tecnologia, quando guiada por propósito, tem o poder de transformar vidas, resolver problemas reais e criar legados duradouros.",
        `Mais do que escrever código, meu objetivo é aplicar conhecimento para construir soluções que façam sentido para pessoas, organizações e para o futuro. Este artigo reflete sobre os pilares que orientam minha jornada como engenheiro de software e pesquisador.

## Por que construir além do digital

Vivemos um tempo em que a tecnologia está em toda parte. Mas presença não é sinônimo de propósito. Construir além do digital é compreender o contexto humano por trás de cada desafio e criar soluções que realmente importam.

## Conhecimento aplicado e impacto humano

Acredito que o conhecimento só ganha valor quando é aplicado de forma prática e ética. Cada projeto, cada sistema e cada linha de código que desenvolvo carrega uma intenção: gerar clareza, eficiência e impacto positivo na vida das pessoas.

## Tecnologia como ferramenta, não como fim

Ferramentas mudam, linguagens evoluem, frameworks surgem e desaparecem. O que permanece é a capacidade de usar a tecnologia como ponte para soluções elegantes e sustentáveis.

## Construindo sistemas que geram legado

Mais do que entregar funcionalidades, busco criar sistemas bem arquitetados, documentados e escaláveis, que possam ser mantidos, evoluídos e que deixem um impacto positivo a longo prazo.

## Conclusão

Construir com propósito é escolher todos os dias o impacto que queremos gerar. É unir técnica, empatia e visão para criar não apenas soluções, mas um futuro melhor.
`,
        "Tecnologia sem propósito é apenas complexidade. Tecnologia com propósito é transformação.",
      ),
      en: fields(
        "Technology with purpose",
        "Reflections on how technology can serve real life when aligned with principles and a clear purpose.",
        "Technology guided by purpose can transform lives, solve real problems, and create lasting legacies.",
        `## Why build beyond the digital

Presence is not the same as purpose. Building beyond the digital means understanding the human context behind every challenge.

## Applied knowledge and human impact

Knowledge only gains value when applied with ethics and intention.

## Technology as a tool, not an end

Tools change. What remains is the capacity to use technology as a bridge to elegant, sustainable solutions.

## Building systems that leave a legacy

Architecture, documentation, and long-term impact matter more than shipping features alone.

## Conclusion

Building with purpose is a daily choice about the impact we want to create.
`,
        "Technology without purpose is only complexity. Technology with purpose is transformation.",
      ),
    }),
    article({
      slug: "arquiteturas-para-impacto-real",
      status: "published",
      featured: false,
      category: "Arquitetura",
      categories: ["Arquitetura"],
      coverImage:
        "/assets/articles/covers/article-card-architecture-building.webp",
      readingTimeMinutes: 8,
      publishedAt: a("2025-05-05T12:00:00.000Z"),
      pt: fields(
        "Arquiteturas para impacto real",
        "Como projetamos espaços e sistemas que resolvem problemas reais e melhoram a experiência das pessoas.",
        "Arquitetura boa é a que serve à vida — digital ou física — com clareza e responsabilidade.",
        `## Projetar para pessoas

## Sistemas que sustentam impacto

## Conclusão
`,
      ),
      en: fields(
        "Architectures for real impact",
        "How we design systems that solve real problems.",
        "",
        `## Designing for people\n\n## Conclusion\n`,
      ),
    }),
    article({
      slug: "ia-etica-e-futuro-humano",
      status: "published",
      featured: false,
      category: "IA",
      categories: ["IA", "Ética"],
      coverImage: "/assets/articles/covers/article-card-sacred-geometry.webp", // data2
      readingTimeMinutes: 10,
      publishedAt: a("2025-04-28T12:00:00.000Z"),
      pt: fields(
        "IA, ética e futuro humano",
        "Explorando os dilemas éticos da inteligência artificial e o papel que ela pode desempenhar na construção de sociedades mais justas.",
        "A inteligência artificial amplia poder — e com ele, responsabilidade.",
        `## Dilemas que não são técnicos

## O papel humano na máquina

## Conclusão
`,
      ),
      en: fields(
        "AI, ethics, and the human future",
        "Ethical dilemmas of AI and just societies.",
        "",
        `## Non-technical dilemmas\n\n## Conclusion\n`,
      ),
    }),
    article({
      slug: "escala-simplicidade-e-consciencia",
      status: "published",
      featured: false,
      category: "Tecnologia",
      categories: ["Tecnologia"],
      coverImage: "/assets/articles/covers/article-card-circular-tech.webp",
      readingTimeMinutes: 7,
      publishedAt: a("2025-04-20T12:00:00.000Z"),
      pt: fields(
        "Escala, simplicidade e consciência",
        "Menos ruído, mais essência. Notas sobre sistemas que escalam com clareza e geram impacto sustentável.",
        "Escalar sem consciência é multiplicar o erro.",
        `## Menos ruído

## Mais essência

## Conclusão
`,
      ),
      en: fields(
        "Scale, simplicity, and consciousness",
        "Notes on systems that scale with clarity.",
        "",
        `## Less noise\n\n## Conclusion\n`,
      ),
    }),
    article({
      slug: "notas-sobre-sistemas-que-importam",
      status: "published",
      featured: false,
      category: "Sistemas",
      categories: ["Sistemas"],
      coverImage: "/assets/articles/covers/article-card-network-nodes.webp",
      readingTimeMinutes: 9,
      publishedAt: a("2025-04-14T12:00:00.000Z"),
      pt: fields(
        "Notas sobre sistemas que importam",
        "Padrões, princípios e práticas para construir soluções robustas que permanecem relevantes com o tempo.",
        "Sistemas relevantes sobrevivem à moda e ao hype.",
        `## Padrões

## Princípios

## Conclusão
`,
      ),
      en: fields(
        "Notes on systems that matter",
        "Patterns and practices for lasting systems.",
        "",
        `## Patterns\n\n## Conclusion\n`,
      ),
    }),
    article({
      slug: "papel-do-conhecimento-aplicado",
      status: "published",
      featured: false,
      category: "Conhecimento",
      categories: ["Conhecimento"],
      coverImage: "/assets/articles/covers/article-card-library-candle.webp",
      readingTimeMinutes: 6,
      publishedAt: a("2025-04-07T12:00:00.000Z"),
      pt: fields(
        "O papel do conhecimento aplicado",
        "Como transformar estudo, pesquisa e experiência em resultados concretos para pessoas, organizações e a sociedade.",
        "Conhecimento sem aplicação é potencial sem direção.",
        `## Do estudo à prática

## Conclusão
`,
      ),
      en: fields(
        "The role of applied knowledge",
        "Turning study into concrete results.",
        "",
        `## From study to practice\n\n## Conclusion\n`,
      ),
    }),
    article({
      slug: "construir-o-futuro-e-uma-escolha-coletiva",
      status: "published",
      featured: false,
      category: "Sociedade",
      categories: ["Sociedade", "Futuro"],
      coverImage: "/assets/articles/covers/article-card-city-night.webp", // data2
      readingTimeMinutes: 8,
      publishedAt: a("2025-03-31T12:00:00.000Z"),
      pt: fields(
        "Construir o futuro é uma escolha coletiva",
        "Tecnologia, cultura e educação como alavancas em um futuro mais humano, equitativo e sustentável.",
        "O futuro não é destino — é construção compartilhada.",
        `## Tecnologia e cultura

## Educação como alavanca

## Conclusão
`,
      ),
      en: fields(
        "Building the future is a collective choice",
        "Technology, culture, and education as levers.",
        "",
        `## Technology and culture\n\n## Conclusion\n`,
      ),
    }),
  ];
}

function toIndexItem(doc: ArticleDoc): ArticleIndexItem {
  return {
    slug: doc.slug,
    status: doc.status,
    featured: Boolean(doc.featured),
    category: doc.category || "",
    categories: doc.categories || [],
    coverImage: doc.coverImage || null,
    readingTimeMinutes: doc.readingTimeMinutes,
    publishedAt: doc.publishedAt,
    updatedAt: doc.updatedAt,
    pt: { title: doc.pt.title, excerpt: doc.pt.excerpt },
    en: { title: doc.en.title, excerpt: doc.en.excerpt },
  };
}

export async function ensureSeed(env: Env): Promise<void> {
  const version = await env.GUIDE_V_CONTENT.get(KEYS.seedVersion);
  const needsArticles = version !== SEED_VERSION;

  if (!(await env.GUIDE_V_CONTENT.get(KEYS.manifesto))) {
    await env.GUIDE_V_CONTENT.put(
      KEYS.manifesto,
      JSON.stringify(defaultManifesto()),
    );
  }
  if (!(await env.GUIDE_V_CONTENT.get(KEYS.contact))) {
    await env.GUIDE_V_CONTENT.put(
      KEYS.contact,
      JSON.stringify(defaultContact()),
    );
  }

  if (needsArticles) {
    const articles = sampleArticles();
    const index: ArticlesIndex = {
      items: articles.map(toIndexItem),
    };
    await Promise.all([
      env.GUIDE_V_CONTENT.put(KEYS.articlesIndex, JSON.stringify(index)),
      ...articles.map((doc) =>
        env.GUIDE_V_CONTENT.put(KEYS.article(doc.slug), JSON.stringify(doc)),
      ),
      env.GUIDE_V_CONTENT.put(KEYS.seedVersion, SEED_VERSION),
    ]);
  }
}

export async function getJson<T>(
  env: Env,
  key: string,
  fallback: () => T,
): Promise<T> {
  await ensureSeed(env);
  const raw = await env.GUIDE_V_CONTENT.get(key);
  if (!raw) return fallback();
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

export { toIndexItem };
