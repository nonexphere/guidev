import { Link } from "react-router-dom";
import { ecosystem } from "../../content/home";
import { useLocale } from "../../i18n/LocaleContext";
import { ThemeImage } from "../ThemeImage/ThemeImage";
import styles from "./EcosystemSection.module.css";

export function EcosystemSection() {
  const { t, lang } = useLocale();
  const actionById: Record<string, string> = {
    "ai-lab": t.ecosystem.explore,
    "scale-architectures": t.ecosystem.explore,
    "notebooks-articles": t.ecosystem.readNow,
    institute: t.ecosystem.knowVision,
  };

  return (
    <section
      id="ecosystem"
      className={styles.section}
      aria-labelledby="ecosystem-title"
    >
      <div className="site-container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.ecosystem.eyebrow}</p>
          <div className={styles.titleRow}>
            <ThemeImage
              className={styles.sideOrnament}
              src="/assets/ornaments/divider-line-diamonds.png"
              alt=""
              aria-hidden
            />
            <h2 id="ecosystem-title" className={styles.title}>
              {t.ecosystem.title}
            </h2>
            <ThemeImage
              className={styles.sideOrnament}
              src="/assets/ornaments/divider-line-diamonds.png"
              alt=""
              aria-hidden
            />
          </div>
        </header>

        <div className={styles.grid}>
          {ecosystem.cards.map((card) => (
            <article key={card.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <ThemeImage
                  src={card.image}
                  lightSrc={
                    "imageLight" in card ? card.imageLight : undefined
                  }
                  alt={card.imageAlt}
                  loading="lazy"
                  className={styles.image}
                />
                <div className={styles.imageOverlay} aria-hidden />
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.description}</p>
                <Link to={card.href} className={styles.action}>
                  {actionById[card.id] || t.ecosystem.explore}
                  <img
                    src="/assets/icons/arrow-right.png"
                    alt=""
                    aria-hidden
                    width={16}
                    height={16}
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.mobileList} lang={lang}>
          {ecosystem.cards.map((card) => (
            <Link key={card.id} to={card.href} className={styles.mobileItem}>
              <ThemeImage
                src={card.imageMobile}
                lightSrc={
                  "imageLightMobile" in card
                    ? card.imageLightMobile
                    : undefined
                }
                alt=""
                className={styles.thumb}
                loading="lazy"
              />
              <span className={styles.mobileText}>
                <span className={styles.mobileTitle}>{card.title}</span>
                <span className={styles.mobileDesc}>
                  {card.descriptionMobile}
                </span>
              </span>
              <img
                src="/assets/icons/chevron-right.png"
                alt=""
                aria-hidden
                className={styles.chevron}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
