import { Link } from "react-router-dom";
import { pillars } from "../../content/home";
import styles from "./PillarCards.module.css";

export function PillarCards() {
  return (
    <section
      id="pillars"
      className={styles.section}
      aria-label="Pilares"
    >
      <div className={`site-container ${styles.grid}`}>
        {pillars.map((card) => (
          <article key={card.id} className={styles.card}>
            <img
              className={styles.icon}
              src={card.icon}
              alt=""
              width={50}
              height={50}
              aria-hidden
            />
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.description}>{card.description}</p>
            <Link to={card.href} className={styles.link}>
              Saiba mais
              <img
                src="/assets/icons/arrow-right.png"
                alt=""
                aria-hidden
                width={16}
                height={16}
              />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
