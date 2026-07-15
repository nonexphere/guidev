import { Link } from "react-router-dom";
import styles from "./admin.module.css";

export function AdminDashboard() {
  return (
    <div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, marginBottom: 12 }}>
        Painel
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
        Edite manifesto, contato e artigos (PT/EN). Dados no Cloudflare KV.
      </p>
      <div className={styles.row}>
        <Link className={styles.btn} to="/admin/manifesto">
          Manifesto
        </Link>
        <Link className={styles.btn} to="/admin/contato">
          Contato
        </Link>
        <Link className={styles.btn} to="/admin/artigos">
          Artigos
        </Link>
      </div>
    </div>
  );
}
