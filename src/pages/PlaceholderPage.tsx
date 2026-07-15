import { Link } from "react-router-dom";
import styles from "./PlaceholderPage.module.css";

type Props = {
  title: string;
  summary: string;
};

export function PlaceholderPage({ title, summary }: Props) {
  return (
    <section className={styles.page}>
      <div className={`site-container ${styles.inner}`}>
        <p className={styles.eyebrow}>Em construção</p>
        <h1 className={styles.title}>{title}</h1>
        <img
          className={styles.divider}
          src="/assets/ornaments/divider-ornament.png"
          alt=""
          aria-hidden
        />
        <p className={styles.summary}>{summary}</p>
        <Link to="/" className={styles.back}>
          ← Voltar ao início
        </Link>
      </div>
    </section>
  );
}
