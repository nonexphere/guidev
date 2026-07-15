export type Lang = "pt" | "en";

export type LocalizedText = {
  title: string;
  body: string;
};

export type LocalizedArticleFields = {
  title: string;
  excerpt: string;
  body: string;
};

export type ManifestoDoc = {
  updatedAt: string;
  pt: LocalizedText;
  en: LocalizedText;
};

export type ContactLink = { label: string; href: string };

export type ContactLocale = {
  title: string;
  intro: string;
  email: string;
  links: ContactLink[];
};

export type ContactDoc = {
  updatedAt: string;
  pt: ContactLocale;
  en: ContactLocale;
};

export type ArticleStatus = "published" | "draft";

export type ArticleIndexItem = {
  slug: string;
  status: ArticleStatus;
  publishedAt: string | null;
  updatedAt: string;
  pt: { title: string; excerpt: string };
  en: { title: string; excerpt: string };
};

export type ArticlesIndex = {
  items: ArticleIndexItem[];
};

export type ArticleDoc = {
  slug: string;
  status: ArticleStatus;
  publishedAt: string | null;
  updatedAt: string;
  pt: LocalizedArticleFields;
  en: LocalizedArticleFields;
};

export type Env = {
  GUIDE_V_CONTENT: KVNamespace;
  ADMIN_TOKEN?: string;
};

export type PagesContext = {
  request: Request;
  env: Env;
  params: Record<string, string>;
  waitUntil: (p: Promise<unknown>) => void;
  next: () => Promise<Response>;
  data: Record<string, unknown>;
};
