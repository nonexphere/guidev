import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../components/Button/Button";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import {
  extractHeadings,
  formatDate,
  formatReading,
  listCardFromIndex,
  pickArticle,
  readingMinutes,
} from "../lib/articles";
import { renderMarkdown } from "../lib/markdown";
import type { ArticleDoc, ArticleIndexItem } from "../lib/types";
import styles from "./ArticleDetail.module.css";

export function ArticleDetailView({
  doc,
  related = [],
}: {
  doc: ArticleDoc;
  related?: ArticleIndexItem[];
}) {
  const { lang, t } = useLocale();
  const picked = pickArticle(doc, lang);
  const content = picked.content;
  const mins = readingMinutes(doc);
  const headings = useMemo(
    () => extractHeadings(content.body),
    [content.body],
  );
  const [activeId, setActiveId] = useState(headings[0]?.id || "");

  useEffect(() => {
    if (!headings.length) return;
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [headings, content.body]);

  const html = renderMarkdown(content.body, { headingIds: true });
  const relatedCards = related
    .filter((r) => r.slug !== doc.slug)
    .slice(0, 3)
    .map((r) => listCardFromIndex(r, lang));

  return (
    <article className={styles.page}>
      <header className={`site-container ${styles.header}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/artigos">{t.articles.title}</Link>
          <span aria-hidden>/</span>
          <span>{content.title}</span>
        </nav>
        <h1 className={styles.title}>{content.title}</h1>
        <div className={styles.meta}>
          <span>{formatDate(doc.publishedAt, lang)}</span>
          <span>{formatReading(mins, lang)}</span>
          {doc.category ? <span>{doc.category}</span> : null}
          <span>{doc.author || t.articles.author}</span>
        </div>
        {picked.usedFallback ? (
          <span className={styles.fallback}>{t.articles.fallbackNote}</span>
        ) : null}
      </header>

      {doc.coverImage ? (
        <div className={`site-container ${styles.cover}`}>
          <ThemeImage src={doc.coverImage} alt="" />
        </div>
      ) : null}

      <div className={`site-container ${styles.bodyLayout}`}>
        {headings.length ? (
          <>
            <aside className={styles.toc} aria-label={t.articles.inThisArticle}>
              <p className={styles.tocEyebrow}>{t.articles.inThisArticle}</p>
              <ul className={styles.tocList}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className={activeId === h.id ? styles.tocActive : undefined}
                    >
                      {h.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
            <details className={styles.tocMobile}>
              <summary>{t.articles.inThisArticle}</summary>
              <ul className={styles.tocList}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          </>
        ) : (
          <div />
        )}

        <div className={styles.content}>
          {content.lead ? <p className={styles.lead}>{content.lead}</p> : null}
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: html }}
          />
          {content.pullQuote ? (
            <blockquote className={styles.quote}>{content.pullQuote}</blockquote>
          ) : null}
        </div>
      </div>

      {relatedCards.length ? (
        <section className={`site-container ${styles.related}`}>
          <div className={styles.relatedHeader}>
            <h2>{t.articles.related}</h2>
          </div>
          <div className={styles.relatedGrid}>
            {relatedCards.map((card) => (
              <Link
                key={card.slug}
                to={`/artigos/${card.slug}`}
                className={styles.relatedCard}
              >
                <ThemeImage src={card.coverImage} alt="" loading="lazy" />
                <div className={styles.relatedCardBody}>
                  <h3>{card.title}</h3>
                  <p>{card.excerpt}</p>
                  <p className={styles.relatedMeta}>
                    {formatDate(card.publishedAt, lang)} ·{" "}
                    {formatReading(card.readingTimeMinutes, lang)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className={`site-container ${styles.cta}`}>
        <div className={styles.ctaLeft}>
          <ThemeImage src="/assets/brand/brand-symbol-orbit.png" alt="" />
          <div>
            <h3>{t.articles.exploreRelatedTitle}</h3>
            <p>{t.articles.exploreRelatedDesc}</p>
          </div>
        </div>
        <Button
          href="/projetos"
          label={t.articles.exploreRelatedCta}
          variant="gold_outline_emphasis"
        />
      </div>
    </article>
  );
}

export function ArticleDetail() {
  const { slug = "" } = useParams();
  const { t } = useLocale();
  const [doc, setDoc] = useState<ArticleDoc | null>(null);
  const [related, setRelated] = useState<ArticleIndexItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setDoc(null);
    setError(null);
    Promise.all([api.getArticle(slug), api.listArticles()])
      .then(([article, index]) => {
        if (cancelled) return;
        setDoc(article);
        const sameCat = index.items.filter(
          (i) =>
            i.slug !== slug &&
            (i.category === article.category ||
              (article.categories || []).some((c) =>
                (i.categories || []).includes(c),
              )),
        );
        const rest = index.items.filter((i) => i.slug !== slug);
        setRelated(
          (sameCat.length ? sameCat : rest).slice(0, 6),
        );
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
      <div className="site-container">
        <p className={styles.status}>{error}</p>
        <Link to="/artigos">← {t.articles.back}</Link>
      </div>
    );
  }

  if (!doc) {
    return <p className={styles.status}>{t.common.loading}</p>;
  }

  return <ArticleDetailView doc={doc} related={related} />;
}
