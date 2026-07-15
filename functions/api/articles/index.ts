import { error, isAuthorized, json } from "../../_lib/http";
import {
  defaultArticlesIndex,
  getJson,
  KEYS,
} from "../../_lib/seed";
import type { ArticlesIndex, PagesContext } from "../../types";

export async function onRequestGet(context: PagesContext) {
  const index = await getJson(
    context.env,
    KEYS.articlesIndex,
    defaultArticlesIndex,
  );
  const admin = isAuthorized(context.request, context.env);
  const url = new URL(context.request.url);
  const status = url.searchParams.get("status");

  let items = index.items;
  if (!admin || status === "published") {
    items = items.filter((i) => i.status === "published");
  } else if (status === "draft") {
    items = items.filter((i) => i.status === "draft");
  }

  items = [...items].sort((a, b) => {
    const da = a.publishedAt || a.updatedAt;
    const db = b.publishedAt || b.updatedAt;
    return db.localeCompare(da);
  });

  const payload: ArticlesIndex = { items };
  return json(payload, { cache: admin ? "none" : "public" });
}

export async function onRequestPost(context: PagesContext) {
  return error(405, "Use PUT /api/articles/:slug to create or update");
}
