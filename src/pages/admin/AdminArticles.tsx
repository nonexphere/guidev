import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import type { ArticleIndexItem } from "../../lib/types";
import styles from "./admin.module.css";

export function AdminArticles() {
  const [items, setItems] = useState<ArticleIndexItem[]>([]);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    api
      .listArticles({ all: true })
      .then((d) => setItems(d.items))
      .catch((e: Error) => setErr(e.message));
  }, []);

  return (
    <div>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, margin: 0 }}>
          Artigos
        </h1>
        <Link className={styles.btn} to="/admin/artigos/novo">
          Novo artigo
        </Link>
      </div>
      {err ? <p className={`${styles.msg} ${styles.err}`}>{err}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Slug</th>
            <th>PT</th>
            <th>EN</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.slug}>
              <td>
                <code>{item.slug}</code>
              </td>
              <td>{item.pt.title || "—"}</td>
              <td>{item.en.title || "—"}</td>
              <td>
                <span
                  className={`${styles.badge} ${
                    item.status === "published" ? styles.badgePublished : ""
                  }`}
                >
                  {item.status}
                </span>
              </td>
              <td>
                <Link to={`/admin/artigos/${item.slug}`}>Editar</Link>
              </td>
            </tr>
          ))}
          {!items.length && !err ? (
            <tr>
              <td colSpan={5} style={{ color: "var(--text-muted)" }}>
                Nenhum artigo ainda.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
