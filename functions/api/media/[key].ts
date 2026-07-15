import { error } from "../../_lib/http";
import type { PagesContext } from "../../types";

export async function onRequestGet(context: PagesContext) {
  const key = context.params.key || "";
  if (!key || key.includes("..")) return error(400, "Invalid key");

  if (context.env.MEDIA) {
    const obj = await context.env.MEDIA.get(key);
    if (!obj) return error(404, "Not found");
    const headers = new Headers();
    obj.writeHttpMetadata(headers);
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
    return new Response(obj.body, { headers });
  }

  const dataUrl = await context.env.GUIDE_V_CONTENT.get(`media:${key}`);
  if (!dataUrl || !dataUrl.startsWith("data:")) return error(404, "Not found");

  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return error(500, "Corrupt media");
  const contentType = match[1];
  const binary = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0));
  return new Response(binary, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
