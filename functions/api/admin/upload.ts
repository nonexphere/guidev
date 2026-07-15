import { error, isAuthorized, json, readJson } from "../../_lib/http";
import type { PagesContext } from "../../types";

/**
 * Store small images as data URLs in KV when R2 is unavailable.
 * Prefer: { "filename": "x.png", "contentType": "image/png", "dataBase64": "..." }
 * Returns { url } where url is a data: URL or /api/media/... if R2 bound.
 */
export async function onRequestPost(context: PagesContext) {
  if (!isAuthorized(context.request, context.env)) {
    return error(401, "Unauthorized");
  }

  const body = await readJson<{
    filename?: string;
    contentType?: string;
    dataBase64?: string;
  }>(context.request);

  if (!body?.dataBase64 || !body.contentType) {
    return error(400, "Expected contentType and dataBase64");
  }

  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowed.includes(body.contentType)) {
    return error(400, "Unsupported content type");
  }

  // rough size limit ~1.5MB base64
  if (body.dataBase64.length > 2_000_000) {
    return error(400, "Image too large (max ~1.5MB)");
  }

  const binary = Uint8Array.from(atob(body.dataBase64), (c) => c.charCodeAt(0));
  const id = crypto.randomUUID();
  const ext =
    body.contentType === "image/png"
      ? "png"
      : body.contentType === "image/webp"
        ? "webp"
        : body.contentType === "image/gif"
          ? "gif"
          : "jpg";
  const key = `uploads-${id}.${ext}`;

  if (context.env.MEDIA) {
    await context.env.MEDIA.put(key, binary, {
      httpMetadata: { contentType: body.contentType },
    });
    return json({ url: `/api/media/${key}`, key });
  }

  // KV fallback: store as data URL reference map (small images only)
  const dataUrl = `data:${body.contentType};base64,${body.dataBase64}`;
  await context.env.GUIDE_V_CONTENT.put(`media:${key}`, dataUrl);
  return json({ url: `/api/media/${key}`, key });
}
