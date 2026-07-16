import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../../lib/api";
import { emptyArticleLocale, readingMinutes } from "../../lib/articles";
import type { ArticleDoc, ArticleStatus, Lang } from "../../lib/types";
import { ArticleDetailView } from "../ArticleDetail";
import styles from "./admin.module.css";

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function emptyDoc(slug: string): ArticleDoc {
  return {
    slug,
    status: "draft",
    featured: false,
    category: "Tecnologia",
    categories: ["Tecnologia"],
    tags: [],
    author: "Guilherme Ferreira",
    coverImage: null,
    readingTimeMinutes: null,
    publishedAt: null,
    updatedAt: new Date().toISOString(),
    pt: emptyArticleLocale(),
    en: emptyArticleLocale(),
  };
}

export function AdminArticleEdit() {
  const { slug: paramSlug = "novo" } = useParams();
  const isNew = paramSlug === "novo";
  const navigate = useNavigate();
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<Lang>("pt");
  const [slug, setSlug] = useState(isNew ? "" : paramSlug);
  const [doc, setDoc] = useState<ArticleDoc | null>(
    isNew ? emptyDoc("") : null,
  );
  const [showPreview, setShowPreview] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isNew) return;
    api
      .getArticle(paramSlug, true)
      .then((d) => {
        setDoc({
          ...emptyDoc(d.slug),
          ...d,
          pt: { ...emptyArticleLocale(), ...d.pt },
          en: { ...emptyArticleLocale(), ...d.en },
        });
        setSlug(d.slug);
      })
      .catch((e: Error) => setErr(e.message));
  }, [isNew, paramSlug]);

  const previewDoc = useMemo(() => {
    if (!doc) return null;
    const s = slug || "preview";
    return {
      ...doc,
      slug: s,
      readingTimeMinutes: doc.readingTimeMinutes || readingMinutes(doc),
      publishedAt: doc.publishedAt || new Date().toISOString(),
    } satisfies ArticleDoc;
  }, [doc, slug]);

  function updateLocale(
    field: keyof ArticleDoc["pt"],
    value: string,
  ) {
    if (!doc) return;
    setDoc({
      ...doc,
      [tab]: { ...doc[tab], [field]: value },
    });
  }

  function insertAtCursor(snippet: string) {
    const el = bodyRef.current;
    if (!doc || !el) {
      updateLocale("body", `${doc?.[tab].body || ""}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const body = doc[tab].body || "";
    const next = body.slice(0, start) + snippet + body.slice(end);
    updateLocale("body", next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  }

  async function onUploadCover(file: File) {
    setUploading(true);
    setErr(null);
    try {
      const { url } = await api.uploadImage(file);
      if (doc) setDoc({ ...doc, coverImage: url });
      setMsg("Capa enviada.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Falha no upload");
    } finally {
      setUploading(false);
    }
  }

  async function onUploadInline(file: File) {
    setUploading(true);
    setErr(null);
    try {
      const { url } = await api.uploadImage(file);
      insertAtCursor(`\n\n![imagem](${url})\n\n`);
      setMsg("Imagem inserida no corpo.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Falha no upload");
    } finally {
      setUploading(false);
    }
  }

  async function onSave(e: FormEvent) {
    e.preventDefault();
    if (!doc) return;
    const finalSlug = isNew
      ? slugify(slug || doc.pt.title || doc.en.title)
      : slug;
    if (!finalSlug) {
      setErr("Slug ou título obrigatório");
      return;
    }
    setSaving(true);
    setMsg(null);
    setErr(null);
    try {
      const categories = doc.category
        ? Array.from(new Set([doc.category, ...(doc.categories || [])]))
        : doc.categories || [];
      const saved = await api.putArticle(finalSlug, {
        ...doc,
        slug: finalSlug,
        categories,
      });
      setDoc({
        ...emptyDoc(saved.slug),
        ...saved,
        pt: { ...emptyArticleLocale(), ...saved.pt },
        en: { ...emptyArticleLocale(), ...saved.en },
      });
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
    <div>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, margin: 0 }}>
          {isNew ? "Novo artigo" : "Editar artigo"}
        </h1>
        <div className={styles.row}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnGhost}`}
            onClick={() => setShowPreview((v) => !v)}
          >
            {showPreview ? "Ocultar preview" : "Mostrar preview"}
          </button>
          <Link to="/admin/artigos">← Lista</Link>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: showPreview ? "minmax(320px, 1fr) minmax(320px, 1fr)" : "1fr",
          gap: 24,
          alignItems: "start",
          marginTop: 20,
        }}
      >
        <form onSubmit={onSave}>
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
            <div className={styles.field}>
              <label>Categoria</label>
              <input
                value={doc.category || ""}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    category: e.target.value,
                    categories: e.target.value
                      ? [e.target.value]
                      : [],
                  })
                }
                placeholder="Tecnologia"
              />
            </div>
            <div className={styles.field}>
              <label>Autor</label>
              <input
                value={doc.author || ""}
                onChange={(e) => setDoc({ ...doc, author: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.row}>
            <label style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={Boolean(doc.featured)}
                onChange={(e) => setDoc({ ...doc, featured: e.target.checked })}
              />
              Destaque na listagem
            </label>
            <div className={styles.field} style={{ margin: 0, minWidth: 120 }}>
              <label>Min. leitura</label>
              <input
                type="number"
                min={1}
                value={doc.readingTimeMinutes ?? ""}
                placeholder="auto"
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    readingTimeMinutes: e.target.value
                      ? Number(e.target.value)
                      : null,
                  })
                }
              />
            </div>
          </div>

          <div className={styles.field}>
            <label>Capa (URL ou upload)</label>
            <input
              value={doc.coverImage || ""}
              onChange={(e) =>
                setDoc({ ...doc, coverImage: e.target.value || null })
              }
              placeholder="/assets/articles/covers/..."
            />
            <input
              type="file"
              accept="image/*"
              style={{ marginTop: 8 }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void onUploadCover(f);
              }}
            />
            {doc.coverImage ? (
              <img
                src={doc.coverImage}
                alt=""
                style={{
                  marginTop: 10,
                  maxWidth: "100%",
                  maxHeight: 140,
                  borderRadius: 6,
                  border: "1px solid rgba(177,138,82,0.3)",
                }}
              />
            ) : null}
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
              onChange={(e) => updateLocale("title", e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label>Excerpt ({tab.toUpperCase()})</label>
            <textarea
              style={{ minHeight: 70 }}
              value={locale.excerpt}
              onChange={(e) => updateLocale("excerpt", e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label>Lead dourado ({tab.toUpperCase()})</label>
            <textarea
              style={{ minHeight: 70 }}
              value={locale.lead}
              onChange={(e) => updateLocale("lead", e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label>Pull quote ({tab.toUpperCase()})</label>
            <textarea
              style={{ minHeight: 60 }}
              value={locale.pullQuote}
              onChange={(e) => updateLocale("pullQuote", e.target.value)}
              placeholder="Citação emoldurada no final do corpo"
            />
          </div>

          <div className={styles.row}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnGhost}`}
              onClick={() => insertAtCursor("\n\n## Nova seção\n\n")}
            >
              + H2
            </button>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnGhost}`}
              onClick={() =>
                insertAtCursor("\n\n**texto em negrito**\n\n")
              }
            >
              Bold
            </button>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnGhost}`}
              onClick={() => {
                const text = window.prompt("Texto do pull-quote no corpo?");
                if (text)
                  setDoc({
                    ...doc,
                    [tab]: { ...doc[tab], pullQuote: text },
                  });
              }}
            >
              Quote
            </button>
            <label className={`${styles.btn} ${styles.btnGhost}`} style={{ cursor: "pointer" }}>
              {uploading ? "Enviando…" : "+ Imagem"}
              <input
                type="file"
                accept="image/*"
                hidden
                disabled={uploading}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void onUploadInline(f);
                }}
              />
            </label>
          </div>

          <div className={styles.field}>
            <label>Corpo markdown ({tab.toUpperCase()})</label>
            <textarea
              ref={bodyRef}
              style={{ minHeight: 320 }}
              value={locale.body}
              onChange={(e) => updateLocale("body", e.target.value)}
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

        {showPreview && previewDoc ? (
          <div
            style={{
              border: "1px solid var(--border-default)",
              borderRadius: 8,
              overflow: "auto",
              maxHeight: "85vh",
              background: "var(--bg-page)",
            }}
          >
            <div
              style={{
                padding: "10px 14px",
                borderBottom: "1px solid var(--border-soft)",
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent-primary)",
              }}
            >
              Preview ({tab.toUpperCase()})
            </div>
            <div style={{ transform: "scale(0.92)", transformOrigin: "top center" }}>
              <ArticleDetailView doc={previewDoc} related={[]} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
