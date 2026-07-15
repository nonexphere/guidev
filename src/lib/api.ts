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
  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = (await res.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      /* ignore */
    }
    throw new Error(message || `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export const api = {
  locale: () =>
    request<{ country: string; lang: "pt" | "en" }>("/api/locale"),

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
