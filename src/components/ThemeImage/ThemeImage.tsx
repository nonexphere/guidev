import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { useThemeOptional } from "../../theme/ThemeContext";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Default / dark (canonical) source — always valid */
  src: string;
  /**
   * Optional light-theme source. **Opt-in only** (no auto `*-light` derivation).
   * Sprite-crop “light” packs are often lower quality than dark masters;
   * only pass lightSrc when the asset has been quality-approved.
   * Missing/404 → falls back to `src`.
   */
  lightSrc?: string;
  /** When false, never use lightSrc (default true) */
  themeAware?: boolean;
};

/**
 * Theme-aware image: uses lightSrc under light theme only when explicitly set.
 * Dark masters remain the visual baseline until OTI delivers real light masters.
 */
export function ThemeImage({
  src,
  lightSrc,
  themeAware = true,
  alt = "",
  ...rest
}: Props) {
  const theme = useThemeOptional();
  const preferLight =
    themeAware && theme?.resolved === "light" && Boolean(lightSrc);

  /** null = still checking; true = light missing; false = light ok */
  const [lightMissing, setLightMissing] = useState<boolean | null>(null);

  useEffect(() => {
    if (!preferLight || !lightSrc) {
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
    probe.src = lightSrc;
    return () => {
      cancelled = true;
      probe.onload = null;
      probe.onerror = null;
    };
  }, [preferLight, lightSrc]);

  const useLight = preferLight && lightSrc && lightMissing === false;
  const resolved =
    preferLight && lightSrc && lightMissing !== true ? lightSrc : src;

  return (
    <img
      {...rest}
      key={resolved}
      src={resolved}
      alt={alt}
      data-theme-image={useLight ? "light" : "dark"}
      onError={(e) => {
        if (preferLight && lightSrc && lightMissing !== true) {
          setLightMissing(true);
          return;
        }
        rest.onError?.(e);
      }}
    />
  );
}
