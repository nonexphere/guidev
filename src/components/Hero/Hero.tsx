import { useLocale } from "../../i18n/LocaleContext";
import { Button } from "../Button/Button";
import { ThemeImage } from "../ThemeImage/ThemeImage";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLocale();
  const h = t.hero;

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden>
        <div className={styles.bgImage} />
        <div className={styles.bgOverlay} />
        <div className={styles.bgStars} />
        <div className={styles.bgRadial} />
        <div className={styles.bgGeometry} />
      </div>

      <ThemeImage
        className={`${styles.corner} ${styles.cornerLeft}`}
        src="/assets/ornaments/ornament-corner-left.png"
        alt=""
        aria-hidden
      />
      <ThemeImage
        className={`${styles.corner} ${styles.cornerRight}`}
        src="/assets/ornaments/ornament-corner-right.png"
        alt=""
        aria-hidden
      />

      <div className={`site-container ${styles.content}`}>
        <div className={styles.emblemWrap} aria-hidden>
          <ThemeImage
            className={styles.emblem}
            src="/assets/brand/brand-symbol-orbit.png"
            alt=""
            width={120}
            height={120}
          />
        </div>

        <h1 id="hero-title" className={styles.title}>
          {h.title}
        </h1>
        <p className={styles.subtitle}>{h.subtitle}</p>
        <p className={styles.domains}>
          {h.domains.map((d, i) => (
            <span key={d}>
              {i > 0 ? <span className={styles.dot}> • </span> : null}
              {d}
            </span>
          ))}
        </p>

        <ThemeImage
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />

        <p className={styles.description}>{h.description}</p>

        <div className={styles.actions}>
          <div className={styles.primaryCol}>
            <Button
              href="/manifesto"
              label={h.primaryCta}
              icon="/assets/icons/compass.png"
              variant="gold_outline_emphasis"
              className={styles.primaryBtn}
            />
            <p className={styles.supporting}>{h.supporting}</p>
          </div>
          <Button
            href="/ecossistema"
            label={h.secondaryCta}
            icon="/assets/icons/library.png"
            variant="dark_outline"
            className={styles.secondary}
          />
        </div>
      </div>
    </section>
  );
}
