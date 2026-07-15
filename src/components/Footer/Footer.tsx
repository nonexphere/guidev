import { Link } from "react-router-dom";
import { footer } from "../../content/home";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={`site-container ${styles.inner}`}>
        <img
          className={`${styles.side} ${styles.sideLeft}`}
          src="/assets/ornaments/ornament-corner-left.png"
          alt=""
          aria-hidden
        />
        <div className={styles.center}>
          <Link to="/" aria-label="Início">
            <img
              src="/assets/brand/brand-symbol.png"
              alt=""
              width={32}
              height={32}
              className={styles.emblem}
            />
          </Link>
          <p className={styles.copy}>{footer.copyright}</p>
        </div>
        <img
          className={`${styles.side} ${styles.sideRight}`}
          src="/assets/ornaments/ornament-corner-right.png"
          alt=""
          aria-hidden
        />
      </div>
    </footer>
  );
}
