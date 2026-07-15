import type { Lang } from "./types";

type Bilingual<T> = { pt: T; en: T };

function hasContent(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "object") {
    const o = value as Record<string, unknown>;
    if ("title" in o || "body" in o) {
      return (
        String(o.title || "").trim().length > 0 ||
        String(o.body || "").trim().length > 0
      );
    }
    if ("intro" in o) {
      return (
        String(o.title || "").trim().length > 0 ||
        String(o.intro || "").trim().length > 0 ||
        String(o.email || "").trim().length > 0
      );
    }
  }
  return false;
}

/** Prefer requested lang; fall back to pt when EN is empty. */
export function pickLocaleContent<T>(
  doc: Bilingual<T>,
  lang: Lang,
): { content: T; lang: Lang; usedFallback: boolean } {
  if (lang === "en" && hasContent(doc.en)) {
    return { content: doc.en, lang: "en", usedFallback: false };
  }
  if (lang === "en") {
    return { content: doc.pt, lang: "pt", usedFallback: true };
  }
  return { content: doc.pt, lang: "pt", usedFallback: false };
}

export function pickArticleListFields(
  item: Bilingual<{ title: string; excerpt: string }>,
  lang: Lang,
): { title: string; excerpt: string; usedFallback: boolean } {
  const picked = pickLocaleContent(item, lang);
  return {
    title: picked.content.title,
    excerpt: picked.content.excerpt,
    usedFallback: picked.usedFallback,
  };
}
