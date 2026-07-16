import { Link } from "react-router-dom";
import { contactPageContent } from "../../content/contato";
import { useLocale } from "../../i18n/LocaleContext";
import { ThemeImage } from "../ThemeImage/ThemeImage";
import styles from "./Footer.module.css";

/** Dark defaults; ThemeImage swaps to *-light when present. */
const SOCIAL_ICONS: Record<string, string> = {
  whatsapp: "/assets/social/social-whatsapp.png",
  linkedin: "/assets/social/social-linkedin.png",
  github: "/assets/social/social-github-light.png",
  instagram: "/assets/social/social-instagram.png",
  x: "/assets/social/social-x.png",
  email: "/assets/social/social-email.png",
};

const SOCIAL_LIGHT: Record<string, string | undefined> = {
  whatsapp: "/assets/social/social-whatsapp-light.png",
  linkedin: "/assets/social/social-linkedin-light.png",
  github: "/assets/social/social-github-light.png",
  instagram: "/assets/social/social-instagram-light.png",
  x: "/assets/social/social-x-light.png",
  email: "/assets/social/social-email-light.png",
};

export function Footer() {
  const { lang, t } = useLocale();
  const contact = contactPageContent[lang] || contactPageContent.pt;
  const socials = contact.channels.filter((c) =>
    ["linkedin", "github", "instagram", "whatsapp"].includes(c.id),
  );

  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={`site-container ${styles.inner}`}>
        <ThemeImage
          className={`${styles.side} ${styles.sideLeft}`}
          src="/assets/ornaments/ornament-corner-left.png"
          alt=""
          aria-hidden
        />
        <div className={styles.center}>
          <Link to="/" aria-label={t.nav.home}>
            <ThemeImage
              src="/assets/brand/brand-symbol.png"
              lightSrc="/assets/brand/brand-symbol-circle-light.png"
              alt=""
              width={32}
              height={32}
              className={styles.emblem}
            />
          </Link>
          <div className={styles.identity}>
            <p className={styles.name}>Guilherme Ferreira</p>
            <p className={styles.role}>
              {lang === "en"
                ? "Software Engineer"
                : "Engenheiro de Software"}
            </p>
          </div>
          <nav className={styles.links} aria-label="Footer">
            <Link to="/manifesto">{t.nav.manifesto}</Link>
            <Link to="/artigos">{t.nav.articles}</Link>
            <Link to="/projetos">{t.nav.projects}</Link>
            <Link to="/contato">{t.nav.contact}</Link>
          </nav>
          <div className={styles.socials}>
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
              >
                <ThemeImage
                  src={SOCIAL_ICONS[s.id] || SOCIAL_ICONS.email}
                  lightSrc={SOCIAL_LIGHT[s.id] || SOCIAL_LIGHT.email}
                  alt=""
                  width={18}
                  height={18}
                />
              </a>
            ))}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
            >
              <ThemeImage
                src={SOCIAL_ICONS.x}
                lightSrc={SOCIAL_LIGHT.x}
                alt=""
                width={18}
                height={18}
              />
            </a>
          </div>
          <p className={styles.copy}>{t.footer.copyright}</p>
        </div>
        <ThemeImage
          className={`${styles.side} ${styles.sideRight}`}
          src="/assets/ornaments/ornament-corner-right.png"
          alt=""
          aria-hidden
        />
      </div>
    </footer>
  );
}
