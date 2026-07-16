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
  themeSwitchMode,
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
  /** When true, preference useEffect must not apply theme (reveal owns apply). */
  const deferApplyRef = useRef(false);
  const revealTimerRef = useRef<number | null>(null);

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
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      /* ignore */
    }
    // Circular / VT path commits visual theme itself; skip double-apply.
    if (deferApplyRef.current) return;
    const next = resolve(preference);
    setResolved(next);
    applyResolved(next);
  }, [preference]);

  useEffect(() => {
    if (preference !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      if (deferApplyRef.current) return;
      const next = resolve("system");
      setResolved(next);
      applyResolved(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [preference]);

  const setPreference = useCallback((pref: ThemePreference) => {
    deferApplyRef.current = false;
    setPreferenceState(pref);
  }, []);

  const commitTheme = useCallback(
    (nextPref: ThemePreference, nextResolved: ResolvedTheme) => {
      deferApplyRef.current = false;
      applyResolved(nextResolved);
      setResolved(nextResolved);
      setPreferenceState(nextPref);
    },
    [],
  );

  const runCircularReveal = useCallback(
    (
      nextPref: ThemePreference,
      nextResolved: ResolvedTheme,
      originEl?: HTMLElement | null,
    ) => {
      const layer = revealRef.current;
      if (!layer) {
        commitTheme(nextPref, nextResolved);
        return;
      }

      if (revealTimerRef.current != null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }

      const rect = originEl?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
      const y = rect ? rect.top + rect.height / 2 : 44;
      document.documentElement.style.setProperty("--reveal-x", `${x}px`);
      document.documentElement.style.setProperty("--reveal-y", `${y}px`);

      // Expand new theme color FROM toggle while document keeps OLD theme.
      layer.style.background =
        nextResolved === "light" ? "#f6f1e8" : "#080807";
      deferApplyRef.current = true;
      layer.classList.remove("is-active");
      void layer.offsetWidth;
      layer.classList.add("is-active");

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        layer.classList.remove("is-active");
        if (revealTimerRef.current != null) {
          window.clearTimeout(revealTimerRef.current);
          revealTimerRef.current = null;
        }
        layer.removeEventListener("animationend", done);
        commitTheme(nextPref, nextResolved);
      };
      layer.addEventListener("animationend", done);
      revealTimerRef.current = window.setTimeout(done, 950);
    },
    [commitTheme],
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

      const hasVT =
        typeof (
          document as Document & { startViewTransition?: unknown }
        ).startViewTransition === "function";

      const mode = themeSwitchMode({
        reducedMotion,
        sameResolved: nextResolved === resolved,
        hasViewTransition: hasVT,
      });

      if (mode === "immediate") {
        commitTheme(nextPref, nextResolved);
        return;
      }

      if (mode === "view-transition") {
        const doc = document as Document & {
          startViewTransition: (cb: () => void) => {
            finished: Promise<void>;
          };
        };
        // Defer preference effect so VT captures old theme first.
        deferApplyRef.current = true;
        setPreferenceState(nextPref);
        const vt = doc.startViewTransition(() => {
          applyResolved(nextResolved);
          setResolved(nextResolved);
        });
        void vt.finished.finally(() => {
          deferApplyRef.current = false;
        });
        return;
      }

      // circular: keep document on OLD theme until expand finishes
      runCircularReveal(nextPref, nextResolved, originEl);
    },
    [preference, reducedMotion, resolved, commitTheme, runCircularReveal],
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
      <div ref={revealRef} className="theme-reveal-layer" aria-hidden />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export function useThemeOptional() {
  return useContext(ThemeContext);
}
