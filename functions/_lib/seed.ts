import type {
  ArticleDoc,
  ArticlesIndex,
  ContactDoc,
  Env,
  ManifestoDoc,
} from "../types";

export const KEYS = {
  manifesto: "manifesto",
  contact: "contact",
  articlesIndex: "articles:index",
  article: (slug: string) => `article:${slug}`,
} as const;

export function defaultManifesto(): ManifestoDoc {
  const now = new Date().toISOString();
  return {
    updatedAt: now,
    pt: {
      title: "Manifesto",
      body: `## Tecnologia a serviço da humanidade

Propósito, ética e consciência no centro de tudo que construímos.

Construo tecnologia, escrevo ideias e desenvolvo iniciativas que transcendem o digital para gerar transformação real na vida das pessoas. Através de software, conhecimento e sistemas, conecto visão, ciência e propósito para impactar o mundo de forma concreta e duradoura.

### Princípios

1. **Propósito antes de escala** — a ferramenta existe para o humano, não o contrário.
2. **Ética na arquitetura** — decisões técnicas carregam consequências sociais.
3. **Conhecimento compartilhado** — escrever, ensinar e documentar fazem parte do ofício.
4. **Impacto real** — preferir resultados mensuráveis na vida das pessoas a métricas vazias.

*Tecnologia com propósito.*
`,
    },
    en: {
      title: "Manifesto",
      body: `## Technology in service of humanity

Purpose, ethics, and conscience at the center of everything we build.

I build technology, write ideas, and develop initiatives that go beyond the digital to create real transformation in people's lives. Through software, knowledge, and systems, I connect vision, science, and purpose to impact the world in concrete and lasting ways.

### Principles

1. **Purpose before scale** — the tool exists for humans, not the other way around.
2. **Ethics in architecture** — technical decisions carry social consequences.
3. **Shared knowledge** — writing, teaching, and documenting are part of the craft.
4. **Real impact** — prefer measurable outcomes in people's lives over empty metrics.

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
      links: [
        { label: "GitHub", href: "https://github.com/nonexphere" },
      ],
    },
    en: {
      title: "Contact",
      intro:
        "Partnerships, projects, and conversations about technology with purpose. Reach out when it makes sense.",
      email: "contato@guilhermeferreira.dev",
      links: [
        { label: "GitHub", href: "https://github.com/nonexphere" },
      ],
    },
  };
}

export function defaultArticlesIndex(): ArticlesIndex {
  return { items: [] };
}

export function sampleArticle(): ArticleDoc {
  const now = new Date().toISOString();
  return {
    slug: "tecnologia-com-proposito",
    status: "published",
    publishedAt: now,
    updatedAt: now,
    pt: {
      title: "Tecnologia com propósito",
      excerpt:
        "Por que construir software sem uma bússola ética é construir no escuro.",
      body: `## Por que propósito importa

Tecnologia sem direção multiplica o que já existe — o melhor e o pior. Escolher o propósito é escolher o que amplificar.

### O que muda na prática

- Priorizar problemas reais
- Medir impacto humano, não só engajamento
- Documentar decisões difíceis

Este é um artigo de exemplo. Edite ou remova no painel admin.
`,
    },
    en: {
      title: "Technology with purpose",
      excerpt:
        "Why building software without an ethical compass is building in the dark.",
      body: `## Why purpose matters

Technology without direction multiplies what already exists — the best and the worst. Choosing purpose is choosing what to amplify.

### What changes in practice

- Prioritize real problems
- Measure human impact, not only engagement
- Document hard decisions

This is a sample article. Edit or remove it in the admin panel.
`,
    },
  };
}

export async function ensureSeed(env: Env): Promise<void> {
  const existing = await env.GUIDE_V_CONTENT.get(KEYS.manifesto);
  if (existing) return;

  const manifesto = defaultManifesto();
  const contact = defaultContact();
  const article = sampleArticle();
  const index: ArticlesIndex = {
    items: [
      {
        slug: article.slug,
        status: article.status,
        publishedAt: article.publishedAt,
        updatedAt: article.updatedAt,
        pt: { title: article.pt.title, excerpt: article.pt.excerpt },
        en: { title: article.en.title, excerpt: article.en.excerpt },
      },
    ],
  };

  await Promise.all([
    env.GUIDE_V_CONTENT.put(KEYS.manifesto, JSON.stringify(manifesto)),
    env.GUIDE_V_CONTENT.put(KEYS.contact, JSON.stringify(contact)),
    env.GUIDE_V_CONTENT.put(KEYS.articlesIndex, JSON.stringify(index)),
    env.GUIDE_V_CONTENT.put(
      KEYS.article(article.slug),
      JSON.stringify(article),
    ),
  ]);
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
