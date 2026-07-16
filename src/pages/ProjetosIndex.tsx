import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { projects } from "../content/projetos";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./ArticlesIndex.module.css";

const CHIPS = ["IA", "Arquitetura", "Conhecimento", "Impacto", "Pesquisa"];

export function ProjetosIndex() {
  const { lang } = useLocale();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string[]>([]);

  const title = lang === "en" ? "Projects" : "Projetos";
  const subtitle =
    lang === "en"
      ? "Technical and creative work that turns vision into real systems."
      : "Trabalho técnico e criativo que transforma visão em sistemas reais.";

  const list = useMemo(() => {
    return projects
      .map((p) => ({
        ...p,
        t: lang === "en" ? p.en : p.pt,
      }))
      .filter((p) => {
        if (q) {
          const s = q.toLowerCase();
          if (
            !p.t.title.toLowerCase().includes(s) &&
            !p.t.summary.toLowerCase().includes(s)
          )
            return false;
        }
        if (cat.length) {
          const cats = p.categories.map((c) => c.toLowerCase());
          if (!cat.some((c) => cats.some((x) => x.includes(c.toLowerCase()))))
            return false;
        }
        return true;
      });
  }, [lang, q, cat]);

  const featured = list.find((p) => p.featured) || list[0];
  const rest = featured ? list.filter((p) => p.slug !== featured.slug) : list;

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
          />
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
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
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={
                lang === "en" ? "Search projects..." : "Buscar projetos..."
              }
            />
          </div>
          <div className={styles.chips}>
            {CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.chip} ${
                  cat.includes(c) ? styles.chipActive : ""
                }`}
                onClick={() =>
                  setCat((prev) =>
                    prev.includes(c)
                      ? prev.filter((x) => x !== c)
                      : [...prev, c],
                  )
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {featured ? (
          <Link to={`/projetos/${featured.slug}`} className={styles.featured}>
            <div className={styles.featuredImage}>
              <ThemeImage
                src={featured.coverImage}
                lightSrc={featured.coverImageLight}
                alt=""
              />
            </div>
            <div className={styles.featuredBody}>
              <p className={styles.eyebrow}>
                {(lang === "en" ? "Featured" : "Destaque") +
                  ` · ${featured.category}`}
              </p>
              <h2 className={styles.featuredTitle}>{featured.t.title}</h2>
              <p className={styles.featuredExcerpt}>{featured.t.summary}</p>
              <span className={styles.readLink}>
                {lang === "en" ? "View project" : "Ver projeto"} →
              </span>
            </div>
          </Link>
        ) : null}

        <div className={styles.grid}>
          {rest.map((p) => (
            <Link
              key={p.slug}
              to={`/projetos/${p.slug}`}
              className={styles.card}
            >
              <div className={styles.cardImage}>
                <ThemeImage
                  src={p.coverImage}
                  lightSrc={p.coverImageLight}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.category}>{p.category}</p>
                <h3 className={styles.cardTitle}>{p.t.title}</h3>
                <p className={styles.cardExcerpt}>{p.t.summary}</p>
                <div className={styles.cardMeta}>
                  <span>{p.status}</span>
                  <span className={styles.readLink}>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
