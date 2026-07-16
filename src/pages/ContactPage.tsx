import { useEffect, useState, type FormEvent } from "react";
import { ThemeImage } from "../components/ThemeImage/ThemeImage";
import { contactPageContent } from "../content/contato";
import { useLocale } from "../i18n/LocaleContext";
import { api } from "../lib/api";
import type { ContactDoc } from "../lib/types";
import styles from "./ContactPage.module.css";

export function ContactPage() {
  const { lang } = useLocale();
  const c = contactPageContent[lang] || contactPageContent.pt;
  const [doc, setDoc] = useState<ContactDoc | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api.getContact().then(setDoc).catch(() => setDoc(null));
  }, []);

  const localeContact = doc
    ? lang === "en" && doc.en?.email
      ? doc.en
      : doc.pt
    : null;
  const emailAddr =
    localeContact?.email || "contato@guilhermeferreira.dev";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, lang }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("err");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <ThemeImage
          className={`${styles.corner} ${styles.cornerL}`}
          src="/assets/ornaments/ornament-corner-left.png"
          alt=""
          aria-hidden
        />
        <ThemeImage
          className={`${styles.corner} ${styles.cornerR}`}
          src="/assets/ornaments/ornament-corner-right.png"
          alt=""
          aria-hidden
        />
        <div className={`site-container ${styles.heroInner}`}>
          <ThemeImage
            className={styles.emblem}
            src="/assets/brand/brand-symbol.png"
            lightSrc="/assets/brand/brand-symbol-circle-light.png"
            alt=""
          />
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.subtitle}>{c.subtitle}</p>
        </div>
      </section>

      <div className="site-container">
      <div className={styles.layout}>
        <div>
          <h2 className={styles.leftTitle}>{c.leftTitle}</h2>
          <p className={styles.leftBody}>{c.leftBody}</p>

          <p className={styles.blockLabel}>{c.emailLabel}</p>
          <div className={styles.emailCard}>
            <a href={`mailto:${emailAddr}`}>{emailAddr}</a>
            <p className={styles.emailNote}>{c.emailNote}</p>
          </div>

          <p className={styles.blockLabel}>{c.converseLabel}</p>
          <div className={styles.channels}>
            {c.channels.map((ch) => {
              const iconMap: Record<string, string> = {
                whatsapp: "/assets/social/social-whatsapp.png",
                linkedin: "/assets/social/social-linkedin.png",
                github: "/assets/social/social-github-light.png",
                instagram: "/assets/social/social-instagram.png",
              };
              const lightMap: Record<string, string> = {
                whatsapp: "/assets/social/social-whatsapp-light.png",
                linkedin: "/assets/social/social-linkedin-light.png",
                github: "/assets/social/social-github-light.png",
                instagram: "/assets/social/social-instagram-light.png",
              };
              return (
              <a
                key={ch.id}
                className={styles.channel}
                href={ch.href}
                target="_blank"
                rel="noreferrer"
              >
                <ThemeImage
                  className={styles.channelIcon}
                  src={iconMap[ch.id] || "/assets/social/social-email.png"}
                  lightSrc={
                    lightMap[ch.id] || "/assets/social/social-email-light.png"
                  }
                  alt=""
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{ch.label}</strong>
                  <span>{ch.note}</span>
                </div>
                <span className={styles.channelArrow}>→</span>
              </a>
            );})}
          </div>

          <div className={styles.careCard}>
            <h3 className={styles.careTitle}>{c.careTitle}</h3>
            <p className={styles.careBody}>{c.careBody}</p>
          </div>
        </div>

        <div>
          <form className={styles.form} onSubmit={onSubmit}>
            <h2 className={styles.formTitle}>{c.formTitle}</h2>
            <ThemeImage
              className={styles.formDivider}
              src="/assets/ornaments/divider-ornament.png"
              alt=""
              aria-hidden
            />
            <div className={styles.field}>
              <label htmlFor="name">{c.name}</label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={c.namePh}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">{c.email}</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={c.emailPh}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="subject">{c.subject}</label>
              <select
                id="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">{c.subjectPh}</option>
                {c.subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.chips}>
              {c.subjects.slice(0, 4).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`${styles.chip} ${
                    subject === s ? styles.chipActive : ""
                  }`}
                  onClick={() => setSubject(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className={styles.field}>
              <label htmlFor="message">{c.message}</label>
              <textarea
                id="message"
                required
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={c.messagePh}
              />
            </div>
            <p className={styles.counter}>{message.length}/1000</p>
            {status === "ok" ? (
              <p className={styles.msgOk}>{c.sent}</p>
            ) : null}
            {status === "err" ? (
              <p className={styles.msgErr}>{c.error}</p>
            ) : null}
            <div className={styles.actions}>
              <button
                type="submit"
                className={styles.chip}
                style={{
                  width: "100%",
                  minHeight: 48,
                  borderColor: "rgba(177,138,82,0.7)",
                  background: "rgba(177,138,82,0.1)",
                  color: "var(--text-primary)",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
                disabled={sending}
              >
                {sending ? "…" : c.send}
              </button>
              <a
                href={c.channels[0].href}
                target="_blank"
                rel="noreferrer"
                className={styles.chip}
                style={{
                  width: "100%",
                  minHeight: 44,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                {c.whatsappCta}
              </a>
            </div>
          </form>

          <div className={styles.bottomRow}>
            <div className={`${styles.responseCard} ${styles.careCard}`}>
              <img
                src="/assets/icons/icon-clock-response.png"
                alt=""
                width={32}
                height={32}
              />
              <h3 className={styles.careTitle}>{c.responseTitle}</h3>
              <p className={styles.careBody}>{c.responseBody}</p>
            </div>
          </div>
        </div>
      </div>
      </div>

      <p className={styles.quote}>“{c.closingQuote}”</p>
      <ThemeImage
        className={styles.quoteDivider}
        src="/assets/ornaments/divider-ornament.png"
        alt=""
        aria-hidden
      />
    </div>
  );
}
