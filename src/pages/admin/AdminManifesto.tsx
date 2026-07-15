import { useEffect, useState, type FormEvent } from "react";
import { api } from "../../lib/api";
import type { Lang, ManifestoDoc } from "../../lib/types";
import styles from "./admin.module.css";

export function AdminManifesto() {
  const [tab, setTab] = useState<Lang>("pt");
  const [doc, setDoc] = useState<ManifestoDoc | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .getManifesto()
      .then(setDoc)
      .catch((e: Error) => setErr(e.message));
  }, []);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    if (!doc) return;
    setSaving(true);
    setMsg(null);
    setErr(null);
    try {
      const saved = await api.putManifesto(doc);
      setDoc(saved);
      setMsg("Manifesto salvo.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  if (!doc && !err) return <p>Carregando…</p>;
  if (!doc) return <p className={styles.err}>{err}</p>;

  const locale = doc[tab];

  return (
    <form onSubmit={onSave}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32 }}>Manifesto</h1>
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${tab === "pt" ? styles.tabActive : ""}`}
          onClick={() => setTab("pt")}
        >
          PT
        </button>
        <button
          type="button"
          className={`${styles.tab} ${tab === "en" ? styles.tabActive : ""}`}
          onClick={() => setTab("en")}
        >
          EN
        </button>
      </div>
      <div className={styles.field}>
        <label>Título ({tab.toUpperCase()})</label>
        <input
          value={locale.title}
          onChange={(e) =>
            setDoc({
              ...doc,
              [tab]: { ...locale, title: e.target.value },
            })
          }
        />
      </div>
      <div className={styles.field}>
        <label>Corpo markdown ({tab.toUpperCase()})</label>
        <textarea
          style={{ minHeight: 320 }}
          value={locale.body}
          onChange={(e) =>
            setDoc({
              ...doc,
              [tab]: { ...locale, body: e.target.value },
            })
          }
        />
      </div>
      {msg ? <p className={styles.msg}>{msg}</p> : null}
      {err ? <p className={`${styles.msg} ${styles.err}`}>{err}</p> : null}
      <button className={styles.btn} type="submit" disabled={saving}>
        {saving ? "Salvando…" : "Salvar"}
      </button>
    </form>
  );
}
