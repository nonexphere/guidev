import { Navigate, NavLink, Outlet } from "react-router-dom";
import { getAdminToken, setAdminToken } from "../../lib/api";
import styles from "./admin.module.css";

export function AdminLayout() {
  const token = getAdminToken();
  if (!token) return <Navigate to="/admin/login" replace />;

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brand}>guidev admin</div>
        <nav className={styles.nav}>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            Dashboard
          </NavLink>
          <NavLink to="/admin/manifesto">Manifesto</NavLink>
          <NavLink to="/admin/contato">Contato</NavLink>
          <NavLink to="/admin/artigos">Artigos</NavLink>
          <a href="/" target="_blank" rel="noreferrer">
            Ver site
          </a>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnGhost}`}
            onClick={() => {
              setAdminToken(null);
              window.location.href = "/admin/login";
            }}
          >
            Sair
          </button>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
