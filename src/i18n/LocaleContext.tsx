import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "../lib/api";
import type { Lang } from "../lib/types";
import { getUi, type UiDict } from "./ui";

const COOKIE = "guidev_lang";
const STORAGE = "guidev_lang";
const GEO_CACHE = "guidev_geo_lang";

type LocaleContextValue = {
  lang: Lang;
  country: string | null;
  ready: boolean;
  manual: boolean;
  setLang: (lang: Lang) => void;
  t: UiDict;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readCookie(): Lang | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)guidev_lang=(pt|en)(?:;|$)/);
  return (match?.[1] as Lang) || null;
}

function writeCookie(lang: Lang) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${COOKIE}=${lang}; path=/; max-age=${maxAge}; samesite=lax`;
}

function readStorage(): Lang | null {
  try {
    const v = localStorage.getItem(STORAGE);
    return v === "pt" || v === "en" ? v : null;
  } catch {
    return null;
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");
  const [country, setCountry] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const cookieLang = readCookie() || readStorage();
      if (cookieLang) {
        if (!cancelled) {
          setLangState(cookieLang);
          setManual(true);
          setReady(true);
        }
        return;
      }

      try {
        const cached = sessionStorage.getItem(GEO_CACHE);
        if (cached === "pt" || cached === "en") {
          if (!cancelled) {
            setLangState(cached);
            setReady(true);
          }
        }
        const geo = await api.locale();
        if (cancelled) return;
        setCountry(geo.country);
        sessionStorage.setItem(GEO_CACHE, geo.lang);
        if (!cookieLang) setLangState(geo.lang);
      } catch {
        if (!cancelled && !cookieLang) setLangState("pt");
      } finally {
        if (!cancelled) setReady(true);
      }
    }

    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setManual(true);
    writeCookie(next);
    try {
      localStorage.setItem(STORAGE, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      lang,
      country,
      ready,
      manual,
      setLang,
      t: getUi(lang),
    }),
    [lang, country, ready, manual, setLang],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
