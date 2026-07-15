import { Button } from "../components/Button/Button";
import { QuickNavigation } from "../components/QuickNavigation/QuickNavigation";
import { iniciativasContent } from "../content/iniciativas";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./IniciativasPage.module.css";

export function IniciativasPage() {
  const { lang } = useLocale();
  const c = iniciativasContent[lang] || iniciativasContent.pt;

  return (
    <div className={styles.page}>
      <section className={`site-container ${styles.hero}`}>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>Instituto</p>
            <h1 className={styles.title}>{c.title}</h1>
            <p className={styles.subtitle}>{c.subtitle}</p>
            <p className={styles.body}>{c.heroBody}</p>
            <div className={styles.actions}>
              <Button
                href={c.ctaPrimary.href}
                label={c.ctaPrimary.label}
                variant="gold_outline_emphasis"
              />
              <Button
                href={c.ctaSecondary.href}
                label={c.ctaSecondary.label}
                variant="dark_outline"
              />
            </div>
          </div>
          <div className={styles.heroImage}>
            <img
              src="/assets/initiatives/institute-hero-earth-hands.webp"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className={`site-container ${styles.section}`}>
        <div className={styles.pillars}>
          {c.pillars.map((p) => (
            <article key={p.title} className={styles.card}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`site-container ${styles.section}`}>
        <h2 className={styles.sectionTitle}>{c.frontsTitle}</h2>
        <div className={styles.fronts}>
          {c.fronts.map((f) => (
            <article key={f.title} className={styles.card}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`site-container ${styles.section}`}>
        <h2 className={styles.sectionTitle}>{c.timelineTitle}</h2>
        <div className={styles.timeline}>
          {c.timeline.map((s) => (
            <article key={s.step} className={styles.step}>
              <p className={styles.stepNum}>{s.step}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className={`site-container ${styles.cta}`}>
        <div>
          <h2>{c.participateTitle}</h2>
          <p>{c.participateBody}</p>
        </div>
        <Button
          href={c.participateCta.href}
          label={c.participateCta.label}
          variant="gold_outline_emphasis"
        />
      </div>

      <QuickNavigation />
    </div>
  );
}
