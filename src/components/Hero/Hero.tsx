import { hero } from "../../content/home";
import { Button } from "../Button/Button";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden>
        <div className={styles.bgImage} />
        <div className={styles.bgOverlay} />
        <div className={styles.bgStars} />
        <div className={styles.bgRadial} />
        <div className={styles.bgGeometry} />
      </div>

      <img
        className={`${styles.corner} ${styles.cornerLeft}`}
        src="/assets/ornaments/ornament-corner-left.png"
        alt=""
        aria-hidden
      />
      <img
        className={`${styles.corner} ${styles.cornerRight}`}
        src="/assets/ornaments/ornament-corner-right.png"
        alt=""
        aria-hidden
      />

      <div className={`site-container ${styles.content}`}>
        <div className={styles.emblemWrap} aria-hidden>
          <img
            className={styles.emblem}
            src="/assets/brand/brand-symbol-orbit.png"
            alt=""
            width={120}
            height={120}
          />
        </div>

        <h1 id="hero-title" className={styles.title}>
          {hero.title}
        </h1>
        <p className={styles.subtitle}>{hero.subtitle}</p>
        <p className={styles.domains}>
          {hero.domains.map((d, i) => (
            <span key={d}>
              {i > 0 ? <span className={styles.dot}> • </span> : null}
              {d}
            </span>
          ))}
        </p>

        <img
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />

        <p className={styles.description}>{hero.description}</p>

        <div className={styles.actions}>
          <div className={styles.primaryCol}>
            <Button
              href={hero.primaryCta.href}
              label={hero.primaryCta.label}
              icon={hero.primaryCta.icon}
              variant="gold_outline_emphasis"
              className={styles.primaryBtn}
            />
            <p className={styles.supporting}>{hero.supporting}</p>
          </div>
          <Button
            href={hero.secondaryCta.href}
            label={hero.secondaryCta.label}
            icon={hero.secondaryCta.icon}
            variant="dark_outline"
            className={styles.secondary}
          />
        </div>
      </div>
    </section>
  );
}
