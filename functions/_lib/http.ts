import type { Env } from "../types";

export function json(
  data: unknown,
  init: ResponseInit & { cache?: "public" | "private" | "none" } = {},
) {
  const { cache = "none", headers: extra, ...rest } = init;
  const headers = new Headers(extra);
  headers.set("Content-Type", "application/json; charset=utf-8");
  if (cache === "public") {
    headers.set("Cache-Control", "public, max-age=60, s-maxage=300");
  } else if (cache === "private") {
    headers.set("Cache-Control", "private, max-age=0");
  } else {
    headers.set("Cache-Control", "no-store");
  }
  return new Response(JSON.stringify(data), { ...rest, headers });
}

export function error(status: number, message: string) {
  return json({ error: message }, { status, cache: "none" });
}

export function isAuthorized(request: Request, env: Env): boolean {
  const token = env.ADMIN_TOKEN;
  if (!token) return false;
  const header = request.headers.get("Authorization") || "";
  return header === `Bearer ${token}`;
}

export async function readJson<T>(request: Request): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
