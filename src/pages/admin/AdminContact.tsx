import { useEffect, useState, type FormEvent } from "react";
import { api } from "../../lib/api";
import type { ContactDoc, Lang } from "../../lib/types";
import styles from "./admin.module.css";

export function AdminContact() {
  const [tab, setTab] = useState<Lang>("pt");
  const [doc, setDoc] = useState<ContactDoc | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .getContact()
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
      const saved = await api.putContact(doc);
      setDoc(saved);
      setMsg("Contato salvo.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  if (!doc && !err) return <p>Carregando…</p>;
  if (!doc) return <p className={styles.err}>{err}</p>;

  const locale = doc[tab];
  const linksText = locale.links
    .map((l) => `${l.label} | ${l.href}`)
    .join("\n");

  return (
    <form onSubmit={onSave}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32 }}>Contato</h1>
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
        <label>Intro ({tab.toUpperCase()})</label>
        <textarea
          value={locale.intro}
          onChange={(e) =>
            setDoc({
              ...doc,
              [tab]: { ...locale, intro: e.target.value },
            })
          }
        />
      </div>
      <div className={styles.field}>
        <label>E-mail ({tab.toUpperCase()})</label>
        <input
          type="email"
          value={locale.email}
          onChange={(e) =>
            setDoc({
              ...doc,
              [tab]: { ...locale, email: e.target.value },
            })
          }
        />
      </div>
      <div className={styles.field}>
        <label>Links (uma por linha: Rótulo | https://…)</label>
        <textarea
          value={linksText}
          onChange={(e) => {
            const links = e.target.value
              .split("\n")
              .map((line) => line.trim())
              .filter(Boolean)
              .map((line) => {
                const [label, ...rest] = line.split("|");
                return {
                  label: (label || "").trim(),
                  href: rest.join("|").trim(),
                };
              })
              .filter((l) => l.label && l.href);
            setDoc({
              ...doc,
              [tab]: { ...locale, links },
            });
          }}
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
