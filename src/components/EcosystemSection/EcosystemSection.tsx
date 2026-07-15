import { Link } from "react-router-dom";
import { ecosystem } from "../../content/home";
import styles from "./EcosystemSection.module.css";

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className={styles.section}
      aria-labelledby="ecosystem-title"
    >
      <div className="site-container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>{ecosystem.eyebrow}</p>
          <div className={styles.titleRow}>
            <img
              className={styles.sideOrnament}
              src="/assets/ornaments/divider-line-diamonds.png"
              alt=""
              aria-hidden
            />
            <h2 id="ecosystem-title" className={styles.title}>
              {ecosystem.title}
            </h2>
            <img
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
                <img
                  src={card.image}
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
                  {card.actionLabel}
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

        <div className={styles.mobileList}>
          {ecosystem.cards.map((card) => (
            <Link
              key={card.id}
              to={card.href}
              className={styles.mobileItem}
            >
              <img
                src={card.imageMobile}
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
