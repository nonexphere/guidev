/**
 * Derive the conventional light-theme path for a dark/default asset URL.
 *
 * Rules (match files on disk under public/assets):
 * - `foo.webp` → `foo-light.webp`
 * - `foo-mobile.webp` → `foo-light-mobile.webp` (light inserted before -mobile)
 * - already `*-light*` → unchanged
 * - data: / absolute external → unchanged
 */
export function lightAssetPath(src: string | undefined | null): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")) {
    return undefined;
  }
  const q = src.indexOf("?");
  const path = q >= 0 ? src.slice(0, q) : src;
  const query = q >= 0 ? src.slice(q) : "";

  const dot = path.lastIndexOf(".");
  if (dot <= 0) return undefined;
  const base = path.slice(0, dot);
  const ext = path.slice(dot);

  if (base.includes("-light")) return src;

  if (base.endsWith("-mobile")) {
    return `${base.slice(0, -"-mobile".length)}-light-mobile${ext}${query}`;
  }

  return `${base}-light${ext}${query}`;
}
