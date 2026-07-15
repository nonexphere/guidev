import { useEffect, useState } from "react";
import { MarkdownView } from "../components/MarkdownView/MarkdownView";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import { pickLocaleContent } from "../lib/content";
import type { ManifestoDoc } from "../lib/types";
import styles from "./EditorialPage.module.css";

export function ManifestoPage() {
  const { lang, t } = useLocale();
  const [doc, setDoc] = useState<ManifestoDoc | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    api
      .getManifesto()
      .then((d) => {
        if (!cancelled) setDoc(d);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message || t.common.error);
      });
    return () => {
      cancelled = true;
    };
  }, [t.common.error]);

  if (error) {
    return (
      <section className={styles.page}>
        <div className={`site-container ${styles.inner}`}>
          <p className={`${styles.status} ${styles.error}`}>{error}</p>
        </div>
      </section>
    );
  }

  if (!doc) {
    return (
      <section className={styles.page}>
        <div className={`site-container ${styles.inner}`}>
          <p className={styles.status}>{t.manifesto.loading}</p>
        </div>
      </section>
    );
  }

  const picked = pickLocaleContent(doc, lang);

  return (
    <section className={styles.page}>
      <div className={`site-container ${styles.inner}`}>
        <p className={styles.eyebrow}>Guilherme Ferreira</p>
        <h1 className={styles.title}>{picked.content.title}</h1>
        {picked.usedFallback ? (
          <span className={styles.fallback}>{t.articles.fallbackNote}</span>
        ) : null}
        <img
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />
        <MarkdownView markdown={picked.content.body} />
      </div>
    </section>
  );
}
