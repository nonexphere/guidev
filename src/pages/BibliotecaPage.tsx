import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { QuickNavigation } from "../components/QuickNavigation/QuickNavigation";
import {
  libraryLabels,
  libraryStaticItems,
  type LibraryItem,
} from "../content/biblioteca";
import { projects } from "../content/projetos";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import type { ArticleIndexItem } from "../lib/types";
import styles from "./ArticlesIndex.module.css";

type Row = {
  id: string;
  type: LibraryItem["type"];
  href: string;
  coverImage?: string;
  title: string;
  excerpt: string;
};

export function BibliotecaPage() {
  const { lang } = useLocale();
  const L = libraryLabels[lang] || libraryLabels.pt;
  const [articles, setArticles] = useState<ArticleIndexItem[]>([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [sort, setSort] = useState<"recent" | "az">("recent");

  useEffect(() => {
    api.listArticles().then((d) => setArticles(d.items)).catch(() => {});
  }, []);

  const rows: Row[] = useMemo(() => {
    const fromArticles: Row[] = articles.map((a) => ({
      id: `a-${a.slug}`,
      type: "artigo",
      href: `/artigos/${a.slug}`,
      coverImage: a.coverImage || undefined,
      title: (lang === "en" ? a.en : a.pt).title || a.pt.title,
      excerpt: (lang === "en" ? a.en : a.pt).excerpt || a.pt.excerpt,
    }));
    const fromProjects: Row[] = projects.map((p) => ({
      id: `p-${p.slug}`,
      type: "projeto",
      href: `/projetos/${p.slug}`,
      coverImage: p.coverImage,
      title: (lang === "en" ? p.en : p.pt).title,
      excerpt: (lang === "en" ? p.en : p.pt).summary,
    }));
    const fromStatic: Row[] = libraryStaticItems.map((i) => ({
      id: i.id,
      type: i.type,
      href: i.href,
      coverImage: i.coverImage,
      title: (lang === "en" ? i.en : i.pt).title,
      excerpt: (lang === "en" ? i.en : i.pt).excerpt,
    }));
    let list = [...fromArticles, ...fromProjects, ...fromStatic];
    if (type !== "all") list = list.filter((r) => r.type === type);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(s) ||
          r.excerpt.toLowerCase().includes(s),
      );
    }
    list.sort((a, b) =>
      sort === "az" ? a.title.localeCompare(b.title) : 0,
    );
    return list;
  }, [articles, lang, q, type, sort]);

  const types = ["all", "artigo", "projeto", "nota", "recurso"] as const;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <div className={`site-container ${styles.heroInner}`}>
          <img
            className={styles.emblem}
            src="/assets/brand/brand-symbol-orbit.png"
            alt=""
          />
          <h1 className={styles.title}>{L.title}</h1>
          <p className={styles.subtitle}>{L.subtitle}</p>
          <img
            className={styles.divider}
            src="/assets/ornaments/divider-ornament.png"
            alt=""
            aria-hidden
          />
        </div>
      </section>

      <div className={`site-container ${styles.section}`}>
        <div className={styles.filters}>
          <div className={styles.searchWrap}>
            <img src="/assets/icons/search.png" alt="" aria-hidden />
            <input
              className={styles.search}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={L.search}
            />
          </div>
          <div className={styles.chips}>
            {types.map((t) => (
              <button
                key={t}
                type="button"
                className={`${styles.chip} ${
                  type === t ? styles.chipActive : ""
                }`}
                onClick={() => setType(t)}
              >
                {L.types[t]}
              </button>
            ))}
          </div>
          <select
            className={styles.sort}
            value={sort}
            onChange={(e) => setSort(e.target.value as "recent" | "az")}
          >
            <option value="recent">{L.sortRecent}</option>
            <option value="az">{L.sortAZ}</option>
          </select>
        </div>

        {!rows.length ? (
          <p className={styles.status}>{L.empty}</p>
        ) : (
          <div className={styles.grid}>
            {rows.map((r) => (
              <Link key={r.id} to={r.href} className={styles.card}>
                <div className={styles.cardImage}>
                  <img
                    src={
                      r.coverImage ||
                      "/assets/articles/covers/article-featured-horizon.webp"
                    }
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.category}>{L.types[r.type]}</p>
                  <h3 className={styles.cardTitle}>{r.title}</h3>
                  <p className={styles.cardExcerpt}>{r.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <QuickNavigation />
    </div>
  );
}
