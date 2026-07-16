import { useRef } from "react";
import { LIGHT_THEME_UI_ENABLED } from "../../theme/featureFlags";
import { useTheme } from "../../theme/ThemeContext";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { preference, resolved, cycleTheme } = useTheme();
  const btnRef = useRef<HTMLButtonElement>(null);

  // Temporarily hide toggle until light theme assets are production-ready.
  // Theme code stays; only the control is gated.
  if (!LIGHT_THEME_UI_ENABLED) {
    return null;
  }

  const label =
    preference === "system"
      ? `Tema: sistema (${resolved === "light" ? "claro" : "escuro"})`
      : preference === "light"
        ? "Tema: claro"
        : "Tema: escuro";

  return (
    <button
      ref={btnRef}
      type="button"
      className={styles.btn}
      aria-label={label}
      title={label}
      onClick={() => cycleTheme(btnRef.current)}
    >
      <span
        className={`${styles.icon} theme-toggle-icon ${
          resolved === "light" ? "is-flipped" : ""
        }`}
        aria-hidden
      >
        {resolved === "light" ? (
          /* sun */
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <circle
              cx="12"
              cy="12"
              r="4"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          /* moon */
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M20 14.5A7.5 7.5 0 0 1 9.5 4 6.5 6.5 0 1 0 20 14.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={styles.badge} aria-hidden>
        {preference === "system" ? "A" : preference === "light" ? "L" : "D"}
      </span>
    </button>
  );
}
