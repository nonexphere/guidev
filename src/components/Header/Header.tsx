import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLocale } from "../../i18n/LocaleContext";
import { LanguageToggle } from "../LanguageToggle/LanguageToggle";
import { ThemeImage } from "../ThemeImage/ThemeImage";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  const { pathname } = useLocation();
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const [underline, setUnderline] = useState({ left: 0, width: 0, opacity: 0 });

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.manifesto, href: "/manifesto" },
    { label: t.nav.articles, href: "/artigos" },
    { label: t.nav.projects, href: "/projetos" },
    { label: t.nav.initiatives, href: "/iniciativas" },
    { label: t.nav.library, href: "/biblioteca" },
    { label: t.nav.contact, href: "/contato" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    if (menuOpen) {
      closeBtnRef.current?.focus();
    }
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useLayoutEffect(() => {
    const list = navListRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) {
      setUnderline((u) => ({ ...u, opacity: 0 }));
      return;
    }
    const listRect = list.getBoundingClientRect();
    const r = active.getBoundingClientRect();
    setUnderline({
      left: r.left - listRect.left + (r.width - 32) / 2,
      width: 32,
      opacity: 1,
    });
  }, [pathname, t.nav.home, menuOpen]);

  return (
    <>
      <header
        id="site-header"
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      >
        <div className={`site-container ${styles.inner}`}>
          <Link
            to="/"
            className={styles.logo}
            aria-label="Guilherme Ferreira"
          >
            <ThemeImage
              src="/assets/brand/brand-symbol.png"
              lightSrc="/assets/brand/brand-symbol-circle-light.png"
              alt=""
              width={38}
              height={38}
            />
          </Link>

          <nav className={`${styles.nav} ${styles.navTrack}`} aria-label="Principal">
            <ul className={styles.navList} ref={navListRef}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={`${styles.navLink} ${
                      isActive(item.href) ? styles.active : ""
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <span
              className="nav-underline"
              style={{
                left: underline.left,
                width: underline.width,
                opacity: underline.opacity,
              }}
              aria-hidden
            />
          </nav>

          <div className={styles.rightSlot}>
            <ThemeToggle />
            <LanguageToggle />
          </div>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <ThemeImage
              src={
                menuOpen
                  ? "/assets/icons/close.png"
                  : "/assets/icons/menu.png"
              }
              alt=""
              width={22}
              height={22}
            />
          </button>
        </div>
      </header>

      <div
        id={menuId}
        ref={menuRef}
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}
        hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className={styles.mobileClose}
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <ThemeImage src="/assets/icons/close.png" alt="" width={22} height={22}  />
        </button>
        <nav aria-label="Mobile">
          <ul className={styles.mobileList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`${styles.mobileLink} ${
                    isActive(item.href) ? styles.active : ""
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.mobileLang}>
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </nav>
      </div>
    </>
  );
}
