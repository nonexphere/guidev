import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MarkdownView } from "../components/MarkdownView/MarkdownView";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import { pickLocaleContent } from "../lib/content";
import type { ArticleDoc } from "../lib/types";
import styles from "./EditorialPage.module.css";

export function ArticleDetail() {
  const { slug = "" } = useParams();
  const { lang, t } = useLocale();
  const [doc, setDoc] = useState<ArticleDoc | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setDoc(null);
    setError(null);
    api
      .getArticle(slug)
      .then((d) => {
        if (!cancelled) setDoc(d);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message || t.common.error);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, t.common.error]);

  if (error) {
    return (
      <section className={styles.page}>
        <div className={`site-container ${styles.inner}`}>
          <Link to="/artigos" className={styles.back}>
            ← {t.articles.back}
          </Link>
          <p className={`${styles.status} ${styles.error}`}>{error}</p>
        </div>
      </section>
    );
  }

  if (!doc) {
    return (
      <section className={styles.page}>
        <div className={`site-container ${styles.inner}`}>
          <p className={styles.status}>{t.common.loading}</p>
        </div>
      </section>
    );
  }

  const picked = pickLocaleContent(doc, lang);
  const date = doc.publishedAt || doc.updatedAt;
  const dateLabel = date
    ? new Date(date).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <section className={styles.page}>
      <div className={`site-container ${styles.inner}`}>
        <Link to="/artigos" className={styles.back}>
          ← {t.articles.back}
        </Link>
        <p className={styles.eyebrow}>{t.articles.reading}</p>
        <h1 className={styles.title}>{picked.content.title}</h1>
        {dateLabel ? <p className={styles.meta}>{dateLabel}</p> : null}
        {picked.usedFallback ? (
          <span className={styles.fallback}>{t.articles.fallbackNote}</span>
        ) : null}
        <MarkdownView markdown={picked.content.body} />
      </div>
    </section>
  );
}
