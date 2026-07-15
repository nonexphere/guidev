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
} from "../../_lib/seed";
import type {
  ArticleDoc,
  ArticleIndexItem,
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
    body: String(raw?.body || "").slice(0, 200_000),
  };
}

function toIndexItem(doc: ArticleDoc): ArticleIndexItem {
  return {
    slug: doc.slug,
    status: doc.status,
    publishedAt: doc.publishedAt,
    updatedAt: doc.updatedAt,
    pt: { title: doc.pt.title, excerpt: doc.pt.excerpt },
    en: { title: doc.en.title, excerpt: doc.en.excerpt },
  };
}

async function rebuildIndex(env: PagesContext["env"], doc: ArticleDoc | null, slug: string) {
  const index = await getJson(env, KEYS.articlesIndex, defaultArticlesIndex);
  const items = index.items.filter((i) => i.slug !== slug);
  if (doc) items.unshift(toIndexItem(doc));
  const next: ArticlesIndex = { items };
  await env.GUIDE_V_CONTENT.put(KEYS.articlesIndex, JSON.stringify(next));
}

export async function onRequestGet(context: PagesContext) {
  const slug = context.params.slug || "";
  if (!SLUG_RE.test(slug)) return error(400, "Invalid slug");

  const raw = await context.env.GUIDE_V_CONTENT.get(KEYS.article(slug));
  if (!raw) return error(404, "Article not found");

  let doc: ArticleDoc;
  try {
    doc = JSON.parse(raw) as ArticleDoc;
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
      existing = JSON.parse(existingRaw) as ArticleDoc;
    } catch {
      existing = null;
    }
  }

  const now = new Date().toISOString();
  const status = body.status === "draft" ? "draft" : "published";
  let publishedAt = existing?.publishedAt ?? null;
  if (status === "published" && !publishedAt) publishedAt = now;
  if (status === "draft") {
    /* keep publishedAt history if was published before */
  }

  const doc: ArticleDoc = {
    slug,
    status,
    publishedAt,
    updatedAt: now,
    pt: normalizeFields(body.pt ?? existing?.pt),
    en: normalizeFields(body.en ?? existing?.en),
  };

  if (!doc.pt.title && !doc.en.title) {
    return error(400, "Title required in at least one language");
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
