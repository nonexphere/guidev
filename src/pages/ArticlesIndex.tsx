import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import { pickArticleListFields } from "../lib/content";
import type { ArticleIndexItem } from "../lib/types";
import styles from "./EditorialPage.module.css";

export function ArticlesIndex() {
  const { lang, t } = useLocale();
  const [items, setItems] = useState<ArticleIndexItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <section className={styles.page}>
      <div className={`site-container ${styles.inner}`}>
        <h1 className={styles.title}>{t.articles.title}</h1>
        <img
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />

        {error ? (
          <p className={`${styles.status} ${styles.error}`}>{error}</p>
        ) : null}
        {!error && !items ? (
          <p className={styles.status}>{t.common.loading}</p>
        ) : null}
        {items && items.length === 0 ? (
          <p className={styles.status}>{t.articles.empty}</p>
        ) : null}

        {items && items.length > 0 ? (
          <div className={styles.list}>
            {items.map((item) => {
              const fields = pickArticleListFields(item, lang);
              return (
                <Link
                  key={item.slug}
                  to={`/artigos/${item.slug}`}
                  className={styles.card}
                >
                  <h2 className={styles.cardTitle}>{fields.title}</h2>
                  {fields.excerpt ? (
                    <p className={styles.cardExcerpt}>{fields.excerpt}</p>
                  ) : null}
                  {fields.usedFallback ? (
                    <span className={styles.fallback}>
                      {t.articles.fallbackNote}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
