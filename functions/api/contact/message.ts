import { error, json, readJson } from "../../_lib/http";
import type { PagesContext } from "../../types";

type MessagePayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  lang?: string;
};

export async function onRequestPost(context: PagesContext) {
  const body = await readJson<MessagePayload>(context.request);
  if (!body?.name || !body?.email || !body?.message) {
    return error(400, "name, email and message are required");
  }

  const entry = {
    id: crypto.randomUUID(),
    name: String(body.name).slice(0, 120),
    email: String(body.email).slice(0, 200),
    subject: String(body.subject || "").slice(0, 120),
    message: String(body.message).slice(0, 1000),
    lang: body.lang === "en" ? "en" : "pt",
    createdAt: new Date().toISOString(),
  };

  const key = "contact:messages";
  let list: unknown[] = [];
  try {
    const raw = await context.env.GUIDE_V_CONTENT.get(key);
    if (raw) list = JSON.parse(raw) as unknown[];
  } catch {
    list = [];
  }
  list.unshift(entry);
  list = list.slice(0, 200);
  await context.env.GUIDE_V_CONTENT.put(key, JSON.stringify(list));

  return json({ ok: true, id: entry.id });
}
