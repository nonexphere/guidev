import type {
  ArticleDoc,
  ArticlesIndex,
  ContactDoc,
  ManifestoDoc,
} from "./types";

const ADMIN_KEY = "guidev_admin_token";

export function getAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(ADMIN_KEY, token);
    else sessionStorage.removeItem(ADMIN_KEY);
  } catch {
    /* ignore */
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  auth = false,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getAdminToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const res = await fetch(path, { ...init, headers });
  const contentType = res.headers.get("content-type") || "";
  const text = await res.text();

  const looksLikeHtml =
    contentType.includes("text/html") ||
    text.trimStart().startsWith("<!doctype") ||
    text.trimStart().startsWith("<!DOCTYPE") ||
    text.trimStart().startsWith("<html");

  if (looksLikeHtml) {
    throw new Error(
      res.ok
        ? "API indisponível neste ambiente (resposta HTML em vez de JSON). Use o site em produção (guidev.pages.dev) ou rode as Pages Functions."
        : `API retornou HTML (HTTP ${res.status}). Verifique o deploy das Functions.`,
    );
  }

  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(
        `Resposta inválida da API (HTTP ${res.status}): ${text.slice(0, 120)}`,
      );
    }
  }

  if (!res.ok) {
    const message =
      data &&
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof (data as { error: unknown }).error === "string"
        ? (data as { error: string }).error
        : res.statusText || `HTTP ${res.status}`;
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  locale: () =>
    request<{ country: string; lang: "pt" | "en" }>("/api/locale"),

  /** Validate admin token without side effects. */
  login: (token: string) =>
    request<{ ok: boolean; token?: string }>("/api/admin/session", {
      method: "POST",
      body: JSON.stringify({ token }),
    }),

  getManifesto: () => request<ManifestoDoc>("/api/manifesto"),
  putManifesto: (doc: ManifestoDoc) =>
    request<ManifestoDoc>(
      "/api/manifesto",
      { method: "PUT", body: JSON.stringify(doc) },
      true,
    ),

  getContact: () => request<ContactDoc>("/api/contact"),
  putContact: (doc: ContactDoc) =>
    request<ContactDoc>(
      "/api/contact",
      { method: "PUT", body: JSON.stringify(doc) },
      true,
    ),

  listArticles: (opts?: { all?: boolean }) =>
    request<ArticlesIndex>(
      opts?.all ? "/api/articles" : "/api/articles?status=published",
      {},
      Boolean(opts?.all),
    ),

  getArticle: (slug: string, admin = false) =>
    request<ArticleDoc>(`/api/articles/${slug}`, {}, admin),

  putArticle: (slug: string, doc: Partial<ArticleDoc>) =>
    request<ArticleDoc>(
      `/api/articles/${slug}`,
      { method: "PUT", body: JSON.stringify(doc) },
      true,
    ),

  deleteArticle: (slug: string) =>
    request<{ ok: boolean }>(
      `/api/articles/${slug}`,
      { method: "DELETE" },
      true,
    ),

  uploadImage: async (file: File) => {
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    const dataBase64 = btoa(binary);
    return request<{ url: string; key: string }>(
      "/api/admin/upload",
      {
        method: "POST",
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type || "image/jpeg",
          dataBase64,
        }),
      },
      true,
    );
  },
};
