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
import { LIGHT_THEME_UI_ENABLED } from "./featureFlags";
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

/** Spec theme_reveal.reduced_motion duration */
export const THEME_CROSSFADE_MS = 120;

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
  const next = resolveTheme(pref, systemIsLight());
  // While light UI is gated off, never surface light (even if OS is light / storage says light).
  if (!LIGHT_THEME_UI_ENABLED && next === "light") return "dark";
  return next;
}

function sanitizePreference(pref: ThemePreference): ThemePreference {
  if (!LIGHT_THEME_UI_ENABLED && (pref === "light" || pref === "system")) {
    // system → OS light would resolve light; pin dark until light is re-enabled
    return "dark";
  }
  return pref;
}

function applyResolved(theme: ResolvedTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

function themePaint(theme: ResolvedTheme): string {
  return theme === "light" ? "#f6f1e8" : "#080807";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    typeof window !== "undefined"
      ? sanitizePreference(readStoredPreference(localStorage))
      : "dark",
  );
  const [resolved, setResolved] = useState<ResolvedTheme>(() =>
    typeof window !== "undefined"
      ? resolve(sanitizePreference(readStoredPreference(localStorage)))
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
    setPreferenceState(sanitizePreference(pref));
  }, []);

  const clearRevealTimer = useCallback(() => {
    if (revealTimerRef.current != null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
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

  const finishLayer = useCallback(
    (
      layer: HTMLDivElement,
      nextPref: ThemePreference,
      nextResolved: ResolvedTheme,
      onAnimEnd: () => void,
    ) => {
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        layer.classList.remove("is-active", "is-crossfade", "is-circular");
        clearRevealTimer();
        layer.removeEventListener("animationend", done);
        commitTheme(nextPref, nextResolved);
        onAnimEnd();
      };
      layer.addEventListener("animationend", done);
      return done;
    },
    [clearRevealTimer, commitTheme],
  );

  /** Spec reduced_motion: opacity crossfade 120ms, no circular expand. */
  const runCrossfade = useCallback(
    (nextPref: ThemePreference, nextResolved: ResolvedTheme) => {
      const layer = revealRef.current;
      if (!layer) {
        commitTheme(nextPref, nextResolved);
        return;
      }

      clearRevealTimer();
      layer.style.background = themePaint(nextResolved);
      deferApplyRef.current = true;
      layer.classList.remove("is-active", "is-crossfade", "is-circular");
      void layer.offsetWidth;
      layer.classList.add("is-active", "is-crossfade");

      const done = finishLayer(layer, nextPref, nextResolved, () => {});
      revealTimerRef.current = window.setTimeout(done, THEME_CROSSFADE_MS + 40);
    },
    [clearRevealTimer, commitTheme, finishLayer],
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

      clearRevealTimer();

      const rect = originEl?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
      const y = rect ? rect.top + rect.height / 2 : 44;
      document.documentElement.style.setProperty("--reveal-x", `${x}px`);
      document.documentElement.style.setProperty("--reveal-y", `${y}px`);

      layer.style.background = themePaint(nextResolved);
      deferApplyRef.current = true;
      layer.classList.remove("is-active", "is-crossfade", "is-circular");
      void layer.offsetWidth;
      layer.classList.add("is-active", "is-circular");

      const done = finishLayer(layer, nextPref, nextResolved, () => {});
      revealTimerRef.current = window.setTimeout(done, 950);
    },
    [clearRevealTimer, commitTheme, finishLayer],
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

      if (mode === "crossfade") {
        runCrossfade(nextPref, nextResolved);
        return;
      }

      if (mode === "view-transition") {
        const doc = document as Document & {
          startViewTransition: (cb: () => void) => {
            finished: Promise<void>;
          };
        };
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

      runCircularReveal(nextPref, nextResolved, originEl);
    },
    [
      preference,
      reducedMotion,
      resolved,
      commitTheme,
      runCrossfade,
      runCircularReveal,
    ],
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
