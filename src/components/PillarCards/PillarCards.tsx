import { Link } from "react-router-dom";
import { useLocale } from "../../i18n/LocaleContext";
import styles from "./PillarCards.module.css";

export function PillarCards() {
  const { t } = useLocale();
  const p = t.pillars;

  const cards = [
    {
      id: "manifesto",
      icon: "/assets/icons/compass.png",
      title: p.manifestoTitle,
      description: p.manifestoDesc,
      href: "/manifesto",
    },
    {
      id: "projects",
      icon: "/assets/icons/projects-cube.png",
      title: p.projectsTitle,
      description: p.projectsDesc,
      href: "/projetos",
    },
    {
      id: "articles",
      icon: "/assets/icons/articles-quill.png",
      title: p.articlesTitle,
      description: p.articlesDesc,
      href: "/artigos",
    },
    {
      id: "initiatives",
      icon: "/assets/icons/initiatives-hands.png",
      title: p.initiativesTitle,
      description: p.initiativesDesc,
      href: "/iniciativas",
    },
  ];

  return (
    <section id="pillars" className={styles.section} aria-label="Pillars">
      <div className={`site-container ${styles.grid}`}>
        {cards.map((card) => (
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
              {p.learnMore}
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
