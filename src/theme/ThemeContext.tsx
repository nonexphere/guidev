import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  nextPreference,
  readStoredPreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
} from "./resolve";

export type { ThemePreference, ResolvedTheme };

type ThemeContextValue = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
  cycleTheme: (originEl?: HTMLElement | null) => void;
  reducedMotion: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemIsLight(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: light)").matches;
}

function resolve(pref: ThemePreference): ResolvedTheme {
  return resolveTheme(pref, systemIsLight());
}

function applyResolved(theme: ResolvedTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    typeof window !== "undefined"
      ? readStoredPreference(localStorage)
      : "system",
  );
  const [resolved, setResolved] = useState<ResolvedTheme>(() =>
    typeof window !== "undefined"
      ? resolve(readStoredPreference(localStorage))
      : "dark",
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const animating = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyRm = () => {
      setReducedMotion(mq.matches);
      document.documentElement.classList.toggle("rm-reduced", mq.matches);
    };
    applyRm();
    mq.addEventListener("change", applyRm);
    return () => mq.removeEventListener("change", applyRm);
  }, []);

  useEffect(() => {
    const next = resolve(preference);
    setResolved(next);
    applyResolved(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      /* ignore */
    }
  }, [preference]);

  useEffect(() => {
    if (preference !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      const next = resolve("system");
      setResolved(next);
      applyResolved(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [preference]);

  const setPreference = useCallback((pref: ThemePreference) => {
    setPreferenceState(pref);
  }, []);

  const runCircularReveal = useCallback(
    (nextResolved: ResolvedTheme, originEl?: HTMLElement | null) => {
      const layer = revealRef.current;
      if (!layer || animating.current) {
        applyResolved(nextResolved);
        setResolved(nextResolved);
        return;
      }

      const rect = originEl?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
      const y = rect ? rect.top + rect.height / 2 : 44;
      document.documentElement.style.setProperty("--reveal-x", `${x}px`);
      document.documentElement.style.setProperty("--reveal-y", `${y}px`);

      // Paint new theme under expanding mask
      layer.style.background =
        nextResolved === "light" ? "#f6f1e8" : "#080807";
      animating.current = true;
      layer.classList.remove("is-active");
      // force reflow
      void layer.offsetWidth;
      layer.classList.add("is-active");

      const done = () => {
        applyResolved(nextResolved);
        setResolved(nextResolved);
        layer.classList.remove("is-active");
        animating.current = false;
        layer.removeEventListener("animationend", done);
      };
      layer.addEventListener("animationend", done);
      // safety timeout
      window.setTimeout(done, 950);
    },
    [],
  );

  const cycleTheme = useCallback(
    (originEl?: HTMLElement | null) => {
      const nextPref = nextPreference(preference);
      const nextResolved = resolve(nextPref);

      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextPref);
      } catch {
        /* ignore */
      }
      setPreferenceState(nextPref);

      if (reducedMotion || nextResolved === resolved) {
        applyResolved(nextResolved);
        setResolved(nextResolved);
        return;
      }

      // View Transitions API when available
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };
      if (typeof doc.startViewTransition === "function") {
        doc.startViewTransition(() => {
          applyResolved(nextResolved);
          setResolved(nextResolved);
        });
        return;
      }

      runCircularReveal(nextResolved, originEl);
    },
    [preference, reducedMotion, resolved, runCircularReveal],
  );

  const value = useMemo(
    () => ({
      preference,
      resolved,
      setPreference,
      cycleTheme,
      reducedMotion,
    }),
    [preference, resolved, setPreference, cycleTheme, reducedMotion],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div
        ref={revealRef}
        className="theme-reveal-layer"
        aria-hidden
      />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

/** Safe for components that may render outside provider (tests). */
export function useThemeOptional() {
  return useContext(ThemeContext);
}
