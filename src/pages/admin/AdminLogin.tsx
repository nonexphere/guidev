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
    const value = token.trim();
    try {
      await api.login(value);
      setAdminToken(value);
      navigate("/admin", { replace: true });
    } catch (err) {
      setAdminToken(null);
      const msg = err instanceof Error ? err.message : "Token inválido";
      if (/unauthorized/i.test(msg)) {
        setError("Senha incorreta.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.shell}>
      <form className={styles.loginBox} onSubmit={onSubmit}>
        <h1>Admin</h1>
        <p>Entre com a senha de administração.</p>
        <div className={styles.field}>
          <label htmlFor="token">Senha</label>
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
