import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api, setAdminToken } from "../../lib/api";
import styles from "./admin.module.css";

export function AdminLogin() {
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAdminToken(token.trim());
    try {
      // Probe auth with a harmless GET that accepts admin header; then try PUT no-op via manifesto fetch then unauthorized check
      await api.getManifesto();
      // Validate write by attempting PUT of same manifesto
      const doc = await api.getManifesto();
      await api.putManifesto(doc);
      navigate("/admin", { replace: true });
    } catch (err) {
      setAdminToken(null);
      setError(err instanceof Error ? err.message : "Token inválido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.shell}>
      <form className={styles.loginBox} onSubmit={onSubmit}>
        <h1>Admin</h1>
        <p>Entre com o token de administração (ADMIN_TOKEN).</p>
        <div className={styles.field}>
          <label htmlFor="token">Token</label>
          <input
            id="token"
            type="password"
            autoComplete="current-password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
          />
        </div>
        {error ? <p className={`${styles.msg} ${styles.err}`}>{error}</p> : null}
        <button className={styles.btn} type="submit" disabled={loading}>
          {loading ? "Validando…" : "Entrar"}
        </button>
      </form>
    </div>
  );
}
