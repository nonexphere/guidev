import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import {
  CATEGORY_CHIPS,
  formatDate,
  formatReading,
  listCardFromIndex,
} from "../lib/articles";
import type { ArticleIndexItem } from "../lib/types";
import styles from "./ArticlesIndex.module.css";

const PAGE_SIZE = 6;

export function ArticlesIndex() {
  const { lang, t } = useLocale();
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState<ArticleIndexItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState(params.get("q") || "");
  const [debouncedQ, setDebouncedQ] = useState(query);
  const [activeCats, setActiveCats] = useState<string[]>([]);
  const [sort, setSort] = useState<"recent" | "oldest" | "az">("recent");
  const page = Math.max(1, Number(params.get("page") || 1));

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQ(query.trim()), 300);
    return () => window.clearTimeout(id);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    api
      .listArticles()
      .then((d) => {
        if (!cancelled) setItems(d.items);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message || t.common.error);
      });
    return () => {
      cancelled = true;
    };
  }, [t.common.error]);

  const filtered = useMemo(() => {
    if (!items) return [];
    let list = items.map((i) => listCardFromIndex(i, lang));

    if (debouncedQ) {
      const q = debouncedQ.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.excerpt.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q),
      );
    }

    if (activeCats.length) {
      list = list.filter((i) => {
        const raw = items.find((x) => x.slug === i.slug);
        const cats = [
          ...(raw?.categories || []),
          raw?.category || "",
          i.category,
        ].map((c) => c.toLowerCase());
        return activeCats.some((c) =>
          cats.some((x) => x.includes(c.toLowerCase())),
        );
      });
    }

    list = [...list].sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      const da = a.publishedAt || "";
      const db = b.publishedAt || "";
      return sort === "oldest" ? da.localeCompare(db) : db.localeCompare(da);
    });

    return list;
  }, [items, lang, debouncedQ, activeCats, sort]);

  const featured =
    filtered.find((i) => i.featured) ||
    filtered[0] ||
    null;

  const rest = featured
    ? filtered.filter((i) => i.slug !== featured.slug)
    : filtered;

  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = rest.slice(0, safePage * PAGE_SIZE);
  const gridItems = pageItems;
  const hasMore = pageItems.length < rest.length;

  function toggleCat(cat: string) {
    setActiveCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
    setParams((p) => {
      p.set("page", "1");
      return p;
    });
  }

  function goPage(n: number) {
    setParams((p) => {
      p.set("page", String(n));
      return p;
    });
    document.getElementById("articles-grid")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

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
            width={88}
            height={88}
          />
          <h1 className={styles.title}>{t.articles.title}</h1>
          <p className={styles.subtitle}>{t.articles.subtitle}</p>
          <ThemeImage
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
              type="search"
              placeholder={t.articles.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className={styles.chips} role="group" aria-label="Categories">
            {CATEGORY_CHIPS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.chip} ${
                  activeCats.includes(cat) ? styles.chipActive : ""
                }`}
                aria-pressed={activeCats.includes(cat)}
                onClick={() => toggleCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <select
            className={styles.sort}
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "recent" | "oldest" | "az")
            }
          >
            <option value="recent">{t.articles.sortRecent}</option>
            <option value="oldest">{t.articles.sortOldest}</option>
            <option value="az">{t.articles.sortAZ}</option>
          </select>
        </div>

        {error ? <p className={styles.status}>{error}</p> : null}
        {!items && !error ? (
          <p className={styles.status}>{t.common.loading}</p>
        ) : null}
        {items && !filtered.length ? (
          <p className={styles.status}>{t.articles.empty}</p>
        ) : null}

        {featured ? (
          <Link to={`/artigos/${featured.slug}`} className={styles.featured}>
            <div className={styles.featuredImage}>
              <ThemeImage src={featured.coverImage} alt="" />
            </div>
            <div className={styles.featuredBody}>
              <p className={styles.eyebrow}>
                {t.articles.featured}
                {featured.category ? ` · ${featured.category}` : ""}
              </p>
              <h2 className={styles.featuredTitle}>{featured.title}</h2>
              <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
              <div className={styles.meta}>
                <span>
                  {formatReading(featured.readingTimeMinutes, lang)}
                </span>
                <span>{formatDate(featured.publishedAt, lang)}</span>
              </div>
              <span className={styles.readLink}>
                {t.articles.readArticle} →
              </span>
            </div>
          </Link>
        ) : null}

        <div id="articles-grid" className={styles.grid}>
          {gridItems.map((card) => (
            <Link
              key={card.slug}
              to={`/artigos/${card.slug}`}
              className={styles.card}
            >
              <div className={styles.cardImage}>
                <ThemeImage src={card.coverImage} alt="" loading="lazy" />
              </div>
              <div className={styles.cardBody}>
                {card.category ? (
                  <p className={styles.category}>{card.category}</p>
                ) : null}
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardExcerpt}>{card.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>
                    {formatReading(card.readingTimeMinutes, lang)} ·{" "}
                    {formatDate(card.publishedAt, lang)}
                  </span>
                  <span className={styles.readLink}>
                    {t.articles.readArticle} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.mobileList}>
          {gridItems.map((card) => (
            <Link
              key={card.slug}
              to={`/artigos/${card.slug}`}
              className={styles.mobileItem}
            >
              <ThemeImage src={card.coverImage} alt="" loading="lazy" />
              <div>
                {card.category ? (
                  <p className={styles.category}>{card.category}</p>
                ) : null}
                <p className={styles.mobileTitle}>{card.title}</p>
                <p className={styles.mobileMeta}>
                  {formatReading(card.readingTimeMinutes, lang)} ·{" "}
                  {formatDate(card.publishedAt, lang)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 ? (
          <div className={styles.pager} aria-label="Pagination">
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage <= 1}
              onClick={() => goPage(safePage - 1)}
            >
              ‹
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(
              (n) => (
                <button
                  key={n}
                  type="button"
                  className={`${styles.pageBtn} ${
                    n === safePage ? styles.pageBtnActive : ""
                  }`}
                  onClick={() => goPage(n)}
                >
                  {n}
                </button>
              ),
            )}
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage >= totalPages}
              onClick={() => goPage(safePage + 1)}
            >
              ›
            </button>
          </div>
        ) : null}

        {hasMore ? (
          <div className={styles.loadMore}>
            <button
              type="button"
              className={styles.loadMoreBtn}
              onClick={() => goPage(safePage + 1)}
            >
              {t.articles.loadMore} ▾
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
