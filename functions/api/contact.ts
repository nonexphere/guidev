import { error, isAuthorized, json, readJson } from "../_lib/http";
import { defaultContact, getJson, KEYS } from "../_lib/seed";
import type { ContactDoc, ContactLocale, PagesContext } from "../types";

function normalizeLocale(raw: Partial<ContactLocale> | undefined): ContactLocale {
  const links = Array.isArray(raw?.links)
    ? raw!.links
        .filter((l) => l && typeof l.label === "string" && typeof l.href === "string")
        .map((l) => ({
          label: String(l.label).slice(0, 80),
          href: String(l.href).slice(0, 500),
        }))
        .slice(0, 20)
    : [];
  return {
    title: String(raw?.title || "").slice(0, 200),
    intro: String(raw?.intro || "").slice(0, 5000),
    email: String(raw?.email || "").slice(0, 200),
    links,
  };
}

export async function onRequestGet(context: PagesContext) {
  const doc = await getJson(context.env, KEYS.contact, defaultContact);
  return json(doc, { cache: "public" });
}

export async function onRequestPut(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }
  const body = await readJson<ContactDoc>(context.request);
  if (!body?.pt || !body?.en) {
    return error(400, "Invalid contact payload");
  }
  const doc: ContactDoc = {
    updatedAt: new Date().toISOString(),
    pt: normalizeLocale(body.pt),
    en: normalizeLocale(body.en),
  };
  await context.env.GUIDE_V_CONTENT.put(KEYS.contact, JSON.stringify(doc));
  return json(doc);
}
