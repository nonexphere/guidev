import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import { pickLocaleContent } from "../lib/content";
import type { ContactDoc } from "../lib/types";
import styles from "./EditorialPage.module.css";

export function ContactPage() {
  const { lang, t } = useLocale();
  const [doc, setDoc] = useState<ContactDoc | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getContact()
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
          <p className={styles.status}>{t.contact.loading}</p>
        </div>
      </section>
    );
  }

  const picked = pickLocaleContent(doc, lang);
  const c = picked.content;

  return (
    <section className={styles.page}>
      <div className={`site-container ${styles.inner}`}>
        <h1 className={styles.title}>{c.title || t.nav.contact}</h1>
        {picked.usedFallback ? (
          <span className={styles.fallback}>{t.articles.fallbackNote}</span>
        ) : null}
        <img
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />
        <div className={styles.contactBlock}>
          {c.intro ? <p className={styles.intro}>{c.intro}</p> : null}
          {c.email ? (
            <p className={styles.email}>
              <span className={styles.eyebrow}>{t.contact.email}</span>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          ) : null}
          {c.links?.length ? (
            <div>
              <p className={styles.eyebrow}>{t.contact.links}</p>
              <ul className={styles.links}>
                {c.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
