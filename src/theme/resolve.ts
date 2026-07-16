export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export function resolveTheme(
  pref: ThemePreference,
  systemIsLight: boolean,
): ResolvedTheme {
  if (pref === "system") return systemIsLight ? "light" : "dark";
  return pref;
}

export function nextPreference(pref: ThemePreference): ThemePreference {
  const order: ThemePreference[] = ["dark", "light", "system"];
  const idx = order.indexOf(pref);
  return order[(idx < 0 ? 0 : idx + 1) % order.length];
}

export function readStoredPreference(
  storage: Pick<Storage, "getItem"> | null,
): ThemePreference {
  try {
    const v = storage?.getItem(THEME_STORAGE_KEY);
    if (v === "dark" || v === "light" || v === "system") return v;
  } catch {
    /* ignore */
  }
  return "system";
}

export type ThemeSwitchMode =
  | "immediate"
  | "crossfade"
  | "view-transition"
  | "circular";

/**
 * How cycleTheme should apply the next theme visually.
 * circular/view-transition/crossfade must NOT apply via preference useEffect first.
 * reduced_motion (ref/motion/system.json theme_reveal): "crossfade 120ms sem circular expand"
 */
export function themeSwitchMode(opts: {
  reducedMotion: boolean;
  sameResolved: boolean;
  hasViewTransition: boolean;
}): ThemeSwitchMode {
  if (opts.sameResolved) return "immediate";
  // Spec: reduced_motion → crossfade 120ms (not snap, not circular)
  if (opts.reducedMotion) return "crossfade";
  if (opts.hasViewTransition) return "view-transition";
  return "circular";
}
