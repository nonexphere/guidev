import { useEffect, useState } from "react";
import { Button } from "../components/Button/Button";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { manifestoContent } from "../content/manifesto";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./ManifestoPage.module.css";

export function ManifestoPage() {
  const { lang } = useLocale();
  const c = manifestoContent[lang] || manifestoContent.pt;
  const [active, setActive] = useState(c.sections[0]?.id || "");

  useEffect(() => {
    const els = c.sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const v = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v?.target?.id) setActive(v.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.3, 0.6] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [c.sections]);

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
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.subtitle}>{c.subtitle}</p>
          <ThemeImage
            className={styles.divider}
            src="/assets/ornaments/divider-ornament.png"
            alt=""
            aria-hidden
          />
        </div>
      </section>

      <div className="site-container">
        <blockquote className={styles.pullHero}>{c.pullQuoteHero}</blockquote>
      </div>

      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <nav className={styles.toc} aria-label={c.tocLabel}>
            <p className={styles.tocEyebrow}>{c.tocLabel}</p>
            <ul className={styles.tocList}>
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={active === s.id ? styles.tocActive : undefined}
                  >
                    <span className={styles.tocNum}>{s.number}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <blockquote className={styles.sideQuote}>{c.sideQuote}</blockquote>
        </aside>

        <div className={styles.main}>
          <details className={styles.tocMobile}>
            <summary>{c.tocLabel}</summary>
            <ul className={styles.tocList}>
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span className={styles.tocNum}>{s.number}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {c.sections.map((s) => (
            <section key={s.id} id={s.id} className={styles.sectionItem}>
              <div className={styles.iconCircle} aria-hidden>
                {s.icon.startsWith("/") ? (
                  <img src={s.icon} alt="" />
                ) : (
                  s.icon
                )}
              </div>
              <div>
                <p className={styles.sectionNum}>{s.number}</p>
                <h2 className={styles.sectionTitle}>{s.title}</h2>
                <p className={styles.sectionBody}>{s.body}</p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className={styles.values}>
        <div className="site-container">
          <div className={styles.valuesHeader}>
            <span className={styles.valuesRule} aria-hidden />
            <p>{c.principlesLabel}</p>
            <span className={styles.valuesRule} aria-hidden />
          </div>
          <div className={styles.valuesGrid}>
            {c.principles.map((p) => (
              <article key={p.id} className={styles.valueCard}>
                <div className={styles.valueIcon} aria-hidden>
                  {p.icon.startsWith("/") ? (
                    <img src={p.icon} alt="" />
                  ) : (
                    p.icon
                  )}
                </div>
                <h3 className={styles.valueTitle}>{p.title}</h3>
                <p className={styles.valueDesc}>{p.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="site-container">
        <div className={styles.cta}>
          <div>
            <p className={styles.ctaEyebrow}>{c.cta.eyebrow}</p>
            <p className={styles.ctaDesc}>{c.cta.description}</p>
          </div>
          <div className={styles.ctaActions}>
            {c.cta.actions.map((a, i) => (
              <Button
                key={a.href}
                href={a.href}
                label={a.label}
                variant={i === 0 ? "gold_outline_emphasis" : "dark_outline"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
