import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { lightAssetPath } from "../../theme/lightAsset";
import { useThemeOptional } from "../../theme/ThemeContext";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Dark / default source */
  src: string;
  /**
   * Preferred when theme is light.
   * If omitted, derives `{stem}-light.{ext}` (and `*-light-mobile` for mobile).
   * Falls back to `src` if the light file is missing.
   */
  lightSrc?: string;
  /** When false, never try light variant (default true) */
  themeAware?: boolean;
};

/**
 * Theme-aware image: prefers light variant under light theme.
 * Preloads light src so React Strict Mode remount aborts do not permanently
 * stick failedLight via img onError.
 */
export function ThemeImage({
  src,
  lightSrc,
  themeAware = true,
  alt = "",
  ...rest
}: Props) {
  const theme = useThemeOptional();
  const derived = lightSrc ?? lightAssetPath(src);
  const preferLight =
    themeAware && theme?.resolved === "light" && Boolean(derived);

  /** null = still checking; true = light missing; false = light ok */
  const [lightMissing, setLightMissing] = useState<boolean | null>(null);

  useEffect(() => {
    if (!preferLight || !derived) {
      setLightMissing(null);
      return;
    }
    let cancelled = false;
    setLightMissing(null);
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled) setLightMissing(false);
    };
    probe.onerror = () => {
      if (!cancelled) setLightMissing(true);
    };
    probe.src = derived;
    return () => {
      cancelled = true;
      probe.onload = null;
      probe.onerror = null;
    };
  }, [preferLight, derived]);

  const useLight = preferLight && derived && lightMissing === false;
  // While probing, still try light (optimistic); if probe fails → dark
  const resolved =
    preferLight && derived && lightMissing !== true ? derived : src;

  return (
    <img
      {...rest}
      key={resolved}
      src={resolved}
      alt={alt}
      data-theme-image={useLight ? "light" : "dark"}
      onError={(e) => {
        // Only fall back if we were showing light and probe already confirmed
        // missing, or probe still pending but load failed for real.
        if (preferLight && derived && lightMissing !== true) {
          setLightMissing(true);
          return;
        }
        rest.onError?.(e);
      }}
    />
  );
}
