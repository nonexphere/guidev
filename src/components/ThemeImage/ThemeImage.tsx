import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { lightAssetPath } from "../../theme/lightAsset";
import { useThemeOptional } from "../../theme/ThemeContext";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Dark / default source */
  src: string;
  /**
   * Preferred when theme is light.
   * If omitted, derives `{stem}-light.{ext}` (and `*-light-mobile` for mobile).
   * Falls back to `src` on 404.
   */
  lightSrc?: string;
  /** When false, never try light variant (default true) */
  themeAware?: boolean;
};

/**
 * Theme-aware image: prefers light variant under light theme, falls back to src
 * on error so missing -light assets never break the UI.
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
  const [failedLight, setFailedLight] = useState(false);

  useEffect(() => {
    setFailedLight(false);
  }, [src, derived, preferLight]);

  const resolved =
    preferLight && derived && !failedLight ? derived : src;

  return (
    <img
      {...rest}
      src={resolved}
      alt={alt}
      onError={(e) => {
        if (preferLight && derived && !failedLight) {
          setFailedLight(true);
          return;
        }
        rest.onError?.(e);
      }}
    />
  );
}
