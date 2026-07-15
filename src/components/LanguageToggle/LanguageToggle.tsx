import { useLocale } from "../../i18n/LocaleContext";
import styles from "./LanguageToggle.module.css";

export function LanguageToggle() {
  const { lang, setLang, t } = useLocale();

  return (
    <div className={styles.wrap} role="group" aria-label={t.lang.label}>
      <button
        type="button"
        className={`${styles.btn} ${lang === "pt" ? styles.active : ""}`}
        onClick={() => setLang("pt")}
        aria-pressed={lang === "pt"}
      >
        {t.lang.pt}
      </button>
      <span className={styles.sep} aria-hidden>
        |
      </span>
      <button
        type="button"
        className={`${styles.btn} ${lang === "en" ? styles.active : ""}`}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
      >
        {t.lang.en}
      </button>
    </div>
  );
}
