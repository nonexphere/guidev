import { error, isAuthorized, json, readJson } from "../_lib/http";
import {
  defaultManifesto,
  getJson,
  KEYS,
} from "../_lib/seed";
import type { ManifestoDoc, PagesContext } from "../types";

export async function onRequestGet(context: PagesContext) {
  const doc = await getJson(
    context.env,
    KEYS.manifesto,
    defaultManifesto,
  );
  return json(doc, { cache: "public" });
}

export async function onRequestPut(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }
  const body = await readJson<ManifestoDoc>(context.request);
  if (!body?.pt || !body?.en) {
    return error(400, "Invalid manifesto payload");
  }
  const doc: ManifestoDoc = {
    updatedAt: new Date().toISOString(),
    pt: {
      title: String(body.pt.title || "").slice(0, 200),
      body: String(body.pt.body || "").slice(0, 200_000),
    },
    en: {
      title: String(body.en.title || "").slice(0, 200),
      body: String(body.en.body || "").slice(0, 200_000),
    },
  };
  await context.env.GUIDE_V_CONTENT.put(KEYS.manifesto, JSON.stringify(doc));
  return json(doc);
}
