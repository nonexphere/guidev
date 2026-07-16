import { error, isAuthorized, json } from "../../_lib/http";
import type { PagesContext } from "../../types";

/** Auth probe for admin login — no side effects. */
export async function onRequestGet(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }
  return json({ ok: true });
}

export async function onRequestPost(context: PagesContext) {
  // Accept password in body as alternate to Authorization header
  let token = "";
  try {
    const body = (await context.request.json()) as { token?: string; password?: string };
    token = String(body.token || body.password || "").trim();
  } catch {
    token = "";
  }

  const expected = context.env.ADMIN_TOKEN;
  if (!expected) {
    return error(503, "ADMIN_TOKEN not configured on this environment");
  }
  if (!token || token !== expected) {
    return error(401, "Unauthorized");
  }
  return json({ ok: true, token });
}
