import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../../lib/api";
import type { ArticleDoc, ArticleStatus, Lang } from "../../lib/types";
import styles from "./admin.module.css";

const emptyDoc = (slug: string): ArticleDoc => ({
  slug,
  status: "draft",
  publishedAt: null,
  updatedAt: new Date().toISOString(),
  pt: { title: "", excerpt: "", body: "" },
  en: { title: "", excerpt: "", body: "" },
});

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function AdminArticleEdit() {
  const { slug: paramSlug = "novo" } = useParams();
  const isNew = paramSlug === "novo";
  const navigate = useNavigate();
  const [tab, setTab] = useState<Lang>("pt");
  const [slug, setSlug] = useState(isNew ? "" : paramSlug);
  const [doc, setDoc] = useState<ArticleDoc | null>(
    isNew ? emptyDoc("") : null,
  );
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) return;
    api
      .getArticle(paramSlug, true)
      .then((d) => {
        setDoc(d);
        setSlug(d.slug);
      })
      .catch((e: Error) => setErr(e.message));
  }, [isNew, paramSlug]);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    if (!doc) return;
    const finalSlug = isNew ? slugify(slug || doc.pt.title || doc.en.title) : slug;
    if (!finalSlug) {
      setErr("Slug ou título obrigatório");
      return;
    }
    setSaving(true);
    setMsg(null);
    setErr(null);
    try {
      const saved = await api.putArticle(finalSlug, {
        ...doc,
        slug: finalSlug,
      });
      setDoc(saved);
      setSlug(saved.slug);
      setMsg("Artigo salvo.");
      if (isNew || paramSlug !== saved.slug) {
        navigate(`/admin/artigos/${saved.slug}`, { replace: true });
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (isNew || !slug) return;
    if (!confirm(`Excluir artigo "${slug}"?`)) return;
    try {
      await api.deleteArticle(slug);
      navigate("/admin/artigos");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro ao excluir");
    }
  }

  if (!doc && !err) return <p>Carregando…</p>;
  if (!doc) return <p className={styles.err}>{err}</p>;

  const locale = doc[tab];

  return (
    <form onSubmit={onSave}>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, margin: 0 }}>
          {isNew ? "Novo artigo" : "Editar artigo"}
        </h1>
        <Link to="/admin/artigos">← Lista</Link>
      </div>

      <div className={styles.grid2}>
        <div className={styles.field}>
          <label>Slug</label>
          <input
            value={slug}
            disabled={!isNew}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="meu-artigo"
          />
        </div>
        <div className={styles.field}>
          <label>Status</label>
          <select
            value={doc.status}
            onChange={(e) =>
              setDoc({ ...doc, status: e.target.value as ArticleStatus })
            }
          >
            <option value="draft">draft</option>
            <option value="published">published</option>
          </select>
        </div>
      </div>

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
        <label>Excerpt ({tab.toUpperCase()})</label>
        <textarea
          style={{ minHeight: 80 }}
          value={locale.excerpt}
          onChange={(e) =>
            setDoc({
              ...doc,
              [tab]: { ...locale, excerpt: e.target.value },
            })
          }
        />
      </div>
      <div className={styles.field}>
        <label>Corpo markdown ({tab.toUpperCase()})</label>
        <textarea
          style={{ minHeight: 280 }}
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

      <div className={styles.row}>
        <button className={styles.btn} type="submit" disabled={saving}>
          {saving ? "Salvando…" : "Salvar"}
        </button>
        {!isNew ? (
          <button
            type="button"
            className={`${styles.btn} ${styles.btnDanger}`}
            onClick={() => void onDelete()}
          >
            Excluir
          </button>
        ) : null}
      </div>
    </form>
  );
}
