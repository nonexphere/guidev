import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { useThemeOptional } from "../../theme/ThemeContext";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Dark / default source */
  src: string;
  /** Preferred when theme is light; falls back to src if missing/404 */
  lightSrc?: string;
};

/**
 * Theme-aware image: prefers lightSrc under light theme, falls back to src
 * on error so missing -light assets never break the UI.
 */
export function ThemeImage({ src, lightSrc, alt = "", ...rest }: Props) {
  const theme = useThemeOptional();
  const preferLight = theme?.resolved === "light" && Boolean(lightSrc);
  const [failedLight, setFailedLight] = useState(false);

  useEffect(() => {
    setFailedLight(false);
  }, [src, lightSrc, preferLight]);

  const resolved =
    preferLight && lightSrc && !failedLight ? lightSrc : src;

  return (
    <img
      {...rest}
      src={resolved}
      alt={alt}
      onError={(e) => {
        if (preferLight && lightSrc && !failedLight) {
          setFailedLight(true);
          return;
        }
        rest.onError?.(e);
      }}
    />
  );
}
