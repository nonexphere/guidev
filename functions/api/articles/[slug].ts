import {
  error,
  isAuthorized,
  json,
  readJson,
  SLUG_RE,
} from "../../_lib/http";
import {
  defaultArticlesIndex,
  getJson,
  KEYS,
  toIndexItem,
} from "../../_lib/seed";
import type {
  ArticleDoc,
  ArticlesIndex,
  LocalizedArticleFields,
  PagesContext,
} from "../../types";

function normalizeFields(
  raw: Partial<LocalizedArticleFields> | undefined,
): LocalizedArticleFields {
  return {
    title: String(raw?.title || "").slice(0, 300),
    excerpt: String(raw?.excerpt || "").slice(0, 1000),
    lead: String(raw?.lead || "").slice(0, 2000),
    body: String(raw?.body || "").slice(0, 200_000),
    pullQuote: String(raw?.pullQuote || "").slice(0, 2000),
  };
}

function estimateReadingTime(doc: ArticleDoc): number {
  const text = `${doc.pt.body} ${doc.en.body} ${doc.pt.lead} ${doc.en.lead}`;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function rebuildIndex(
  env: PagesContext["env"],
  doc: ArticleDoc | null,
  slug: string,
) {
  const index = await getJson(env, KEYS.articlesIndex, defaultArticlesIndex);
  const items = index.items.filter((i) => i.slug !== slug);
  if (doc) {
    // only one featured
    if (doc.featured) {
      for (const it of items) it.featured = false;
    }
    items.unshift(toIndexItem(doc));
  }
  const next: ArticlesIndex = { items };
  await env.GUIDE_V_CONTENT.put(KEYS.articlesIndex, JSON.stringify(next));
}

function migrateArticle(raw: Record<string, unknown>): ArticleDoc {
  const pt = (raw.pt || {}) as Record<string, unknown>;
  const en = (raw.en || {}) as Record<string, unknown>;
  return {
    slug: String(raw.slug || ""),
    status: raw.status === "draft" ? "draft" : "published",
    featured: Boolean(raw.featured),
    category: String(raw.category || ""),
    categories: Array.isArray(raw.categories)
      ? (raw.categories as string[])
      : raw.category
        ? [String(raw.category)]
        : [],
    tags: Array.isArray(raw.tags) ? (raw.tags as string[]) : [],
    author: String(raw.author || "Guilherme Ferreira"),
    coverImage: (raw.coverImage as string) || null,
    readingTimeMinutes:
      typeof raw.readingTimeMinutes === "number"
        ? raw.readingTimeMinutes
        : null,
    publishedAt: (raw.publishedAt as string) || null,
    updatedAt: (raw.updatedAt as string) || new Date().toISOString(),
    pt: normalizeFields({
      title: String(pt.title || ""),
      excerpt: String(pt.excerpt || ""),
      lead: String(pt.lead || ""),
      body: String(pt.body || ""),
      pullQuote: String(pt.pullQuote || ""),
    }),
    en: normalizeFields({
      title: String(en.title || ""),
      excerpt: String(en.excerpt || ""),
      lead: String(en.lead || ""),
      body: String(en.body || ""),
      pullQuote: String(en.pullQuote || ""),
    }),
  };
}

export async function onRequestGet(context: PagesContext) {
  const slug = context.params.slug || "";
  if (!SLUG_RE.test(slug)) return error(400, "Invalid slug");

  await getJson(context.env, KEYS.articlesIndex, defaultArticlesIndex);

  const raw = await context.env.GUIDE_V_CONTENT.get(KEYS.article(slug));
  if (!raw) return error(404, "Article not found");

  let doc: ArticleDoc;
  try {
    doc = migrateArticle(JSON.parse(raw) as Record<string, unknown>);
  } catch {
    return error(500, "Corrupt article");
  }

  const admin = isAuthorized(context.request, context.env);
  if (doc.status !== "published" && !admin) {
    return error(404, "Article not found");
  }

  return json(doc, { cache: admin ? "none" : "public" });
}

export async function onRequestPut(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }
  const slug = context.params.slug || "";
  if (!SLUG_RE.test(slug)) return error(400, "Invalid slug");

  const body = await readJson<Partial<ArticleDoc>>(context.request);
  if (!body) return error(400, "Invalid JSON");

  const existingRaw = await context.env.GUIDE_V_CONTENT.get(KEYS.article(slug));
  let existing: ArticleDoc | null = null;
  if (existingRaw) {
    try {
      existing = migrateArticle(
        JSON.parse(existingRaw) as Record<string, unknown>,
      );
    } catch {
      existing = null;
    }
  }

  const now = new Date().toISOString();
  const status = body.status === "draft" ? "draft" : "published";
  let publishedAt = existing?.publishedAt ?? null;
  if (status === "published" && !publishedAt) publishedAt = now;

  const doc: ArticleDoc = {
    slug,
    status,
    featured: Boolean(body.featured ?? existing?.featured),
    category: String(body.category ?? existing?.category ?? "").slice(0, 80),
    categories: Array.isArray(body.categories)
      ? body.categories.map(String).slice(0, 12)
      : existing?.categories || [],
    tags: Array.isArray(body.tags)
      ? body.tags.map(String).slice(0, 20)
      : existing?.tags || [],
    author: String(
      body.author ?? existing?.author ?? "Guilherme Ferreira",
    ).slice(0, 120),
    coverImage:
      body.coverImage === undefined
        ? existing?.coverImage || null
        : body.coverImage
          ? String(body.coverImage).slice(0, 500)
          : null,
    readingTimeMinutes:
      body.readingTimeMinutes === undefined
        ? existing?.readingTimeMinutes ?? null
        : body.readingTimeMinutes,
    publishedAt,
    updatedAt: now,
    pt: normalizeFields(body.pt ?? existing?.pt),
    en: normalizeFields(body.en ?? existing?.en),
  };

  if (!doc.categories.length && doc.category) {
    doc.categories = [doc.category];
  }
  if (!doc.category && doc.categories[0]) {
    doc.category = doc.categories[0];
  }

  if (!doc.pt.title && !doc.en.title) {
    return error(400, "Title required in at least one language");
  }

  if (doc.readingTimeMinutes == null) {
    doc.readingTimeMinutes = estimateReadingTime(doc);
  }

  // clear other featured flags in KV docs when this is featured
  if (doc.featured) {
    const index = await getJson(
      context.env,
      KEYS.articlesIndex,
      defaultArticlesIndex,
    );
    for (const item of index.items) {
      if (item.slug === slug || !item.featured) continue;
      const raw = await context.env.GUIDE_V_CONTENT.get(KEYS.article(item.slug));
      if (!raw) continue;
      try {
        const other = migrateArticle(JSON.parse(raw) as Record<string, unknown>);
        other.featured = false;
        await context.env.GUIDE_V_CONTENT.put(
          KEYS.article(item.slug),
          JSON.stringify(other),
        );
      } catch {
        /* ignore */
      }
    }
  }

  await context.env.GUIDE_V_CONTENT.put(
    KEYS.article(slug),
    JSON.stringify(doc),
  );
  await rebuildIndex(context.env, doc, slug);
  return json(doc);
}

export async function onRequestDelete(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }
  const slug = context.params.slug || "";
  if (!SLUG_RE.test(slug)) return error(400, "Invalid slug");

  await context.env.GUIDE_V_CONTENT.delete(KEYS.article(slug));
  await rebuildIndex(context.env, null, slug);
  return json({ ok: true, slug });
}
