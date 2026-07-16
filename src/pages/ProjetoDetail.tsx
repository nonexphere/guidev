import { Link, useParams } from "react-router-dom";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { getProject } from "../content/projetos";
import { useLocale } from "../i18n/LocaleContext";
import { renderMarkdown } from "../lib/markdown";
import styles from "./ArticleDetail.module.css";

export function ProjetoDetail() {
  const { slug = "" } = useParams();
  const { lang, t } = useLocale();
  const project = getProject(slug);

  if (!project) {
    return (
      <div className="site-container">
        <p className={styles.status}>
          {lang === "en" ? "Project not found." : "Projeto não encontrado."}
        </p>
        <Link to="/projetos">← {lang === "en" ? "Projects" : "Projetos"}</Link>
      </div>
    );
  }

  const c = lang === "en" ? project.en : project.pt;
  const html = renderMarkdown(c.body, { headingIds: true });

  return (
    <article className={styles.page}>
      <header className={`site-container ${styles.header}`}>
        <nav className={styles.breadcrumb}>
          <Link to="/projetos">
            {lang === "en" ? "Projects" : "Projetos"}
          </Link>
          <span>/</span>
          <span>{c.title}</span>
        </nav>
        <h1 className={styles.title}>{c.title}</h1>
        <div className={styles.meta}>
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <p className={styles.lead} style={{ marginTop: 18, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
          {c.description}
        </p>
      </header>

      <div className={`site-container ${styles.cover}`}>
        <ThemeImage
          src={project.coverImage}
          lightSrc={project.coverImageLight}
          alt=""
        />
      </div>

      <div className={`site-container ${styles.bodyLayout}`}>
        <aside className={styles.toc}>
          <p className={styles.tocEyebrow}>
            {lang === "en" ? "Details" : "Detalhes"}
          </p>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 12 }}>
            <strong style={{ color: "var(--text-primary)" }}>Stack</strong>
            <br />
            {project.tech.join(" · ")}
          </p>
          {project.links.map((l) => (
            <p key={l.href} style={{ marginBottom: 8 }}>
              <Link to={l.href} style={{ color: "var(--accent-primary)", fontSize: 13 }}>
                {l.label} →
              </Link>
            </p>
          ))}
        </aside>
        <div className={styles.content}>
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>

      <div className={`site-container ${styles.cta}`}>
        <div className={styles.ctaLeft}>
          <ThemeImage src="/assets/brand/brand-symbol-orbit.png" alt="" />
          <div>
            <h3>
              {lang === "en" ? "Explore more" : "Explorar mais"}
            </h3>
            <p>
              {lang === "en"
                ? "Articles, initiatives, and the broader ecosystem."
                : "Artigos, iniciativas e o ecossistema completo."}
            </p>
          </div>
        </div>
        <Link className={styles.ctaBtn} to="/artigos">
          {t.nav.articles}
        </Link>
      </div>
    </article>
  );
}
