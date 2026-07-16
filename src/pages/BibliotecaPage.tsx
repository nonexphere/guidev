import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import {
  libraryCategories,
  libraryCollections,
  libraryLabels,
  libraryStaticItems,
  typeIcons,
  type LibraryItem,
  type LibraryType,
} from "../content/biblioteca";
import { projects } from "../content/projetos";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import type { ArticleIndexItem } from "../lib/types";
import styles from "./BibliotecaPage.module.css";

type Row = {
  id: string;
  type: LibraryType;
  href: string;
  coverImage?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
  title: string;
  excerpt: string;
  action: string;
};

const FILTER_TYPES = [
  "all",
  "artigo",
  "livro",
  "nota",
  "documento",
  "referencia",
] as const;

export function BibliotecaPage() {
  const { lang } = useLocale();
  const L = libraryLabels[lang] || libraryLabels.pt;
  const [articles, setArticles] = useState<ArticleIndexItem[]>([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<"recent" | "az" | "type">("recent");

  useEffect(() => {
    api
      .listArticles()
      .then((d) => setArticles(d.items))
      .catch(() => {});
  }, []);

  const rows: Row[] = useMemo(() => {
    const fromArticles: Row[] = articles.map((a) => {
      const c = lang === "en" ? a.en : a.pt;
      return {
        id: `a-${a.slug}`,
        type: "artigo" as const,
        href: `/artigos/${a.slug}`,
        coverImage: a.coverImage || undefined,
        tags: a.categories?.length ? a.categories : a.category ? [a.category] : [],
        category: (a.category || "").toLowerCase(),
        featured: Boolean(a.featured),
        title: c.title || a.pt.title,
        excerpt: c.excerpt || a.pt.excerpt,
        action: lang === "en" ? "Read" : "Ler",
      };
    });

    const fromProjects: Row[] = projects.map((p) => {
      const c = lang === "en" ? p.en : p.pt;
      return {
        id: `p-${p.slug}`,
        type: "projeto" as const,
        href: `/projetos/${p.slug}`,
        coverImage: p.coverImage,
        tags: p.categories,
        category: p.category.toLowerCase(),
        featured: p.featured,
        title: c.title,
        excerpt: c.summary,
        action: lang === "en" ? "Explore" : "Explorar",
      };
    });

    const fromStatic: Row[] = libraryStaticItems.map((i: LibraryItem) => {
      const c = lang === "en" ? i.en : i.pt;
      return {
        id: i.id,
        type: i.type,
        href: i.href,
        coverImage: i.coverImage,
        tags: i.tags,
        category: i.category,
        featured: i.featured,
        title: c.title,
        excerpt: c.excerpt,
        action: c.action || (lang === "en" ? "Open" : "Abrir"),
      };
    });

    let list = [...fromStatic, ...fromArticles, ...fromProjects];

    // Prefer static curated types for filter chips; keep projects out of "all"
    // resource grid noise by de-duplicating instituto if both static+project
    const seen = new Set<string>();
    list = list.filter((r) => {
      const key = r.title.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (type !== "all") list = list.filter((r) => r.type === type);
    if (category !== "all") {
      list = list.filter((r) => {
        const cat = (r.category || "").toLowerCase();
        const tags = (r.tags || []).map((t) => t.toLowerCase());
        return (
          cat.includes(category) ||
          tags.some((t) => t.includes(category) || category.includes(t))
        );
      });
    }
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(s) ||
          r.excerpt.toLowerCase().includes(s) ||
          (r.tags || []).some((t) => t.toLowerCase().includes(s)),
      );
    }

    list = [...list].sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "type") return a.type.localeCompare(b.type);
      // featured first for "recent"
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });

    return list;
  }, [articles, lang, q, type, category, sort]);

  const featured =
    rows.find((r) => r.featured) ||
    rows.find((r) => r.coverImage) ||
    rows[0] ||
    null;
  const rest = featured ? rows.filter((r) => r.id !== featured.id) : rows;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <ThemeImage
          className={`${styles.corner} ${styles.cornerL}`}
          src="/assets/ornaments/ornament-corner-left.png"
          alt=""
          aria-hidden
        />
        <ThemeImage
          className={`${styles.corner} ${styles.cornerR}`}
          src="/assets/ornaments/ornament-corner-right.png"
          alt=""
          aria-hidden
        />
        <div className={`site-container ${styles.heroInner}`}>
          <ThemeImage
            className={styles.emblem}
            src="/assets/brand/brand-symbol-orbit.png"
            alt=""
            width={80}
            height={80}
          />
          <h1 className={styles.title}>{L.title}</h1>
          <p className={styles.subtitle}>{L.subtitle}</p>
          <ThemeImage
            className={styles.divider}
            src="/assets/ornaments/divider-ornament.png"
            alt=""
            aria-hidden
          />
        </div>
      </section>

      <div className={styles.main}>
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <img src="/assets/icons/search.png" alt="" aria-hidden />
            <input
              className={styles.search}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={L.search}
              type="search"
            />
          </div>
          <select
            className={styles.sort}
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "recent" | "az" | "type")
            }
          >
            <option value="recent">{L.sortRecent}</option>
            <option value="az">{L.sortAZ}</option>
            <option value="type">{L.sortType}</option>
          </select>
        </div>

        <div className={styles.chips} role="group" aria-label={L.types.all}>
          {FILTER_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.chip} ${type === t ? styles.chipActive : ""}`}
              onClick={() => setType(t)}
              aria-pressed={type === t}
            >
              {typeIcons[t] ? (
                <img src={typeIcons[t]} alt="" aria-hidden />
              ) : null}
              {L.types[t]}
            </button>
          ))}
        </div>

        <div className={styles.body}>
          <aside className={styles.sidebar}>
            <div className={styles.panel}>
              <p className={styles.panelTitle}>{L.categories}</p>
              <ul className={styles.catList}>
                <li>
                  <button
                    type="button"
                    className={category === "all" ? styles.catActive : undefined}
                    onClick={() => setCategory("all")}
                  >
                    {L.types.all}
                  </button>
                  <span className={styles.count}>{rows.length}</span>
                </li>
                {libraryCategories.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={
                        category === c.id ? styles.catActive : undefined
                      }
                      onClick={() =>
                        setCategory((prev) => (prev === c.id ? "all" : c.id))
                      }
                    >
                      {lang === "en" ? c.en : c.pt}
                    </button>
                    <span className={styles.count}>{c.count}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.panelLink}
                onClick={() => setCategory("all")}
              >
                {L.viewAllCategories} →
              </button>
            </div>

            <div className={styles.panel}>
              <p className={styles.panelTitle}>{L.collections}</p>
              <ul className={styles.colList}>
                {libraryCollections.map((c) => (
                  <li key={c.id}>
                    <button type="button">
                      {lang === "en" ? c.en : c.pt}
                    </button>
                    <span className={styles.count}>
                      {c.count} {L.items}
                    </span>
                  </li>
                ))}
              </ul>
              <span className={styles.panelLink}>{L.viewAllCollections} →</span>
            </div>

            <div className={styles.saveCard}>
              <img
                className={styles.saveIcon}
                src="/assets/icons/icon-bookmark.png"
                alt=""
                aria-hidden
              />
              <h3>{L.saveTitle}</h3>
              <p>{L.saveBody}</p>
              <span className={styles.saveCta}>{L.saveCta}</span>
            </div>
          </aside>

          <div className={styles.content}>
            {!rows.length ? (
              <p className={styles.status}>{L.empty}</p>
            ) : (
              <>
                {featured ? (
                  <>
                    <p className={styles.sectionLabel}>{L.featured}</p>
                    <Link to={featured.href} className={styles.featured}>
                      <div className={styles.featuredImage}>
                        <ThemeImage
                          src={
                            featured.coverImage ||
                            "/assets/library/library-featured-books-cube.webp"
                          }
                          alt=""
                        />
                      </div>
                      <div className={styles.featuredBody}>
                        <p className={styles.typeLabel}>
                          {typeIcons[featured.type] ? (
                            <img
                              src={typeIcons[featured.type]}
                              alt=""
                              aria-hidden
                            />
                          ) : null}
                          {L.types[featured.type] || featured.type}
                        </p>
                        <h2 className={styles.featuredTitle}>
                          {featured.title}
                        </h2>
                        <p className={styles.featuredExcerpt}>
                          {featured.excerpt}
                        </p>
                        {featured.tags?.length ? (
                          <div className={styles.tags}>
                            {featured.tags.slice(0, 4).map((tag) => (
                              <span key={tag} className={styles.tag}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <span className={styles.readLink}>
                          {featured.action} →
                        </span>
                      </div>
                    </Link>
                  </>
                ) : null}

                <p className={styles.sectionLabel}>{L.allResources}</p>
                <div className={styles.grid}>
                  {rest.map((r) => (
                    <Link key={r.id} to={r.href} className={styles.card}>
                      <p className={styles.typeLabel}>
                        {typeIcons[r.type] ? (
                          <img src={typeIcons[r.type]} alt="" aria-hidden />
                        ) : null}
                        {L.types[r.type] || r.type}
                      </p>
                      <h3 className={styles.cardTitle}>{r.title}</h3>
                      <p className={styles.cardExcerpt}>{r.excerpt}</p>
                      <div className={styles.cardFooter}>
                        {r.tags?.[0] ? (
                          <span className={styles.tag}>{r.tags[0]}</span>
                        ) : (
                          <span />
                        )}
                        <span className={styles.cardAction}>
                          {r.action} →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
