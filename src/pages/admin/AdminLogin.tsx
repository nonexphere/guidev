import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { setAdminToken } from "../../lib/api";
import styles from "./admin.module.css";

async function validateAdminPassword(password: string): Promise<void> {
  const res = await fetch("/api/admin/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: password }),
  });
  const contentType = res.headers.get("content-type") || "";
  const text = await res.text();
  const isHtml =
    contentType.includes("text/html") ||
    text.trimStart().toLowerCase().startsWith("<!doctype") ||
    text.trimStart().toLowerCase().startsWith("<html");

  if (isHtml) {
    throw new Error(
      "API indisponível neste ambiente. Use https://guidev.pages.dev/admin/login",
    );
  }

  let data: { error?: string; ok?: boolean } = {};
  try {
    data = text ? (JSON.parse(text) as { error?: string; ok?: boolean }) : {};
  } catch {
    throw new Error(`Resposta inválida da API (HTTP ${res.status})`);
  }

  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Unauthorized");
  }
}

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
      await validateAdminPassword(value);
      setAdminToken(value);
      navigate("/admin", { replace: true });
    } catch (err) {
      setAdminToken(null);
      const msg = err instanceof Error ? err.message : "Senha inválida";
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
