import type { ArticleDoc, ArticleIndexItem, Lang } from "./types";
import { pickLocaleContent } from "./content";

export function readingMinutes(doc: {
  readingTimeMinutes?: number | null;
  pt?: { body?: string; lead?: string };
  en?: { body?: string; lead?: string };
}): number {
  if (doc.readingTimeMinutes && doc.readingTimeMinutes > 0) {
    return doc.readingTimeMinutes;
  }
  const text = `${doc.pt?.body || ""} ${doc.en?.body || ""} ${doc.pt?.lead || ""}`;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200) || 1);
}

export function formatDate(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatReading(mins: number, lang: Lang): string {
  return lang === "pt" ? `${mins} min de leitura` : `${mins} min read`;
}

export function extractHeadings(markdown: string): { id: string; label: string }[] {
  const lines = (markdown || "").split("\n");
  const out: { id: string; label: string }[] = [];
  for (const line of lines) {
    const m = line.match(/^##\s+(.+)$/);
    if (!m) continue;
    const label = m[1].trim();
    const id = slugifyHeading(label);
    out.push({ id, label });
  }
  return out;
}

export function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Inject ids into h2 for TOC anchors. */
export function enhanceMarkdownHeadings(md: string): string {
  return (md || "").replace(/^##\s+(.+)$/gm, (_, title: string) => {
    const id = slugifyHeading(title.trim());
    return `## <span id="${id}">${title.trim()}</span>`;
  });
}

export function normalizeArticleFields(raw: Partial<ArticleDoc["pt"]> | undefined) {
  return {
    title: raw?.title || "",
    excerpt: raw?.excerpt || "",
    lead: raw?.lead || "",
    body: raw?.body || "",
    pullQuote: raw?.pullQuote || "",
  };
}

export function emptyArticleLocale() {
  return { title: "", excerpt: "", lead: "", body: "", pullQuote: "" };
}

export function pickArticle(
  doc: ArticleDoc,
  lang: Lang,
): {
  content: ArticleDoc["pt"];
  usedFallback: boolean;
  lang: Lang;
} {
  return pickLocaleContent(
    {
      pt: normalizeArticleFields(doc.pt),
      en: normalizeArticleFields(doc.en),
    },
    lang,
  );
}

export function listCardFromIndex(item: ArticleIndexItem, lang: Lang) {
  const fields = pickLocaleContent(
    {
      pt: item.pt,
      en: item.en,
    },
    lang,
  );
  return {
    title: fields.content.title,
    excerpt: fields.content.excerpt,
    usedFallback: fields.usedFallback,
    category: item.category || item.categories?.[0] || "",
    coverImage:
      item.coverImage ||
      "/assets/articles/covers/article-featured-horizon.webp",
    slug: item.slug,
    featured: Boolean(item.featured),
    readingTimeMinutes: item.readingTimeMinutes || 5,
    publishedAt: item.publishedAt,
  };
}

export const CATEGORY_CHIPS = [
  "Tecnologia",
  "IA",
  "Sociedade",
  "Arquitetura",
  "Futuro",
  "Sistemas",
  "Conhecimento",
] as const;
