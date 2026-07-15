#!/usr/bin/env python3
"""Chroma-key magenta backgrounds, crop sprites, export WebP/PNG assets."""
from __future__ import annotations

import os
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "ref" / "data1"
OUT = ROOT / "public" / "assets"

# Magenta chroma: near #FF00FF / hot pink used in sheets
def chroma_key(im: Image.Image, soft: int = 40) -> Image.Image:
    im = im.convert("RGBA")
    pixels = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            # Magenta: high R, low G, high B
            # Also catch near-pure magenta pinks
            magenta_score = min(r, b) - g
            if r > 180 and b > 180 and g < 120 and magenta_score > 60:
                # Soft edge: fade based on how magenta
                if r > 220 and b > 220 and g < 80:
                    pixels[x, y] = (r, g, b, 0)
                elif magenta_score > soft + 80:
                    pixels[x, y] = (r, g, b, 0)
                else:
                    # semi-transparent fringe
                    alpha = max(0, min(255, int(255 * (1 - (magenta_score - 60) / 140))))
                    if alpha < 30:
                        alpha = 0
                    pixels[x, y] = (r, g, b, alpha)
    return im


def bbox_content(im: Image.Image, alpha_thresh: int = 16, pad: int = 4) -> tuple[int, int, int, int]:
    a = im.split()[-1]
    # getbbox returns non-zero region
    bb = a.point(lambda p: 255 if p > alpha_thresh else 0).getbbox()
    if not bb:
        return (0, 0, im.width, im.height)
    l, t, r, b = bb
    l = max(0, l - pad)
    t = max(0, t - pad)
    r = min(im.width, r + pad)
    b = min(im.height, b + pad)
    return (l, t, r, b)


def crop_content(im: Image.Image, pad: int = 4) -> Image.Image:
    return im.crop(bbox_content(im, pad=pad))


def save_png(im: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG", optimize=True)
    print(f"  PNG {path.relative_to(ROOT)} {im.size}")


def save_webp(im: Image.Image, path: Path, quality: int = 88) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    # WebP with alpha if present
    if im.mode != "RGBA":
        im = im.convert("RGB")
    else:
        # if mostly opaque, keep RGBA
        pass
    im.save(path, "WEBP", quality=quality, method=6)
    print(f"  WEBP {path.relative_to(ROOT)} {im.size}")


def load_keyed(name_substr: str) -> Image.Image:
    files = sorted(DATA.glob("*.png"))
    for f in files:
        if name_substr in f.name:
            print(f"Loading {f.name}...")
            return chroma_key(Image.open(f))
    raise FileNotFoundError(name_substr)


def extract_grid(im: Image.Image, rows: int, cols: int, margin_ratio: float = 0.04) -> list[Image.Image]:
    """Split sheet into grid cells and crop content of each."""
    w, h = im.size
    cell_w, cell_h = w / cols, h / rows
    cells = []
    for row in range(rows):
        for col in range(cols):
            # inner margin to avoid bleeding
            m = min(cell_w, cell_h) * margin_ratio
            box = (
                int(col * cell_w + m),
                int(row * cell_h + m),
                int((col + 1) * cell_w - m),
                int((row + 1) * cell_h - m),
            )
            cell = im.crop(box)
            # skip nearly empty
            bb = bbox_content(cell, alpha_thresh=20, pad=0)
            area = (bb[2] - bb[0]) * (bb[3] - bb[1])
            if area < 80:
                cells.append(None)
                continue
            cells.append(crop_content(cell, pad=6))
    return cells


def main() -> None:
    print("=== Process assets ===")
    OUT.mkdir(parents=True, exist_ok=True)

    # --- Sheet 1: monograms (3 cols x 3 rows-ish, irregular) ---
    s1 = load_keyed("13_08_55 (1)")
    # Manual crops based on visual layout (3x3-ish with empty center-right of row2)
    # Better: auto-detect connected components via scanning non-empty regions
    # Use a simple grid 3x3
    mons = extract_grid(s1, 3, 3, margin_ratio=0.06)
    # Expected order:
    # 0 main square, 1 orbit, 2 simple square
    # 3 cross/compass, 4 small, 5 divider
    # 6 floral frame, 7 diamond frame, 8 empty?
    names1 = [
        "brand-symbol-main",
        "brand-symbol-orbit",
        "brand-symbol-simple",
        "brand-symbol-cross",
        "brand-symbol-mini",
        "divider-ornament",
        "brand-symbol-floral",
        "brand-symbol-diamond",
        None,
    ]
    for cell, name in zip(mons, names1):
        if cell is None or name is None:
            continue
        dest = OUT / ("brand" if name.startswith("brand") else "ornaments") / f"{name}.png"
        save_png(cell, dest)

    # --- Sheet 2: ornaments ---
    s2 = load_keyed("13_08_55 (2)")
    # Corners are at four corners of the sheet
    w, h = s2.size
    # Top-left corner ornament
    tl = crop_content(s2.crop((0, 0, w // 3, h // 3)), pad=4)
    save_png(tl, OUT / "ornaments" / "ornament-corner-left.png")
    tr = crop_content(s2.crop((2 * w // 3, 0, w, h // 3)), pad=4)
    save_png(tr, OUT / "ornaments" / "ornament-corner-right.png")
    # Bottom row symbols - center lower area
    # Extract horizontal dividers from middle band
    mid = s2.crop((int(w * 0.15), int(h * 0.18), int(w * 0.85), int(h * 0.72)))
    # Split mid into horizontal strips for dividers
    mw, mh = mid.size
    strips = [
        ("divider-line-diamonds", 0.0, 0.12),
        ("divider-knot", 0.12, 0.28),
        ("divider-brackets", 0.28, 0.42),
        ("divider-squares", 0.42, 0.55),
        ("divider-center-knot", 0.55, 0.72),
        ("divider-triple", 0.72, 0.90),
    ]
    for name, y0, y1 in strips:
        strip = crop_content(mid.crop((0, int(mh * y0), mw, int(mh * y1))), pad=2)
        if strip.width > 20:
            save_png(strip, OUT / "ornaments" / f"{name}.png")

    # Bottom symbols row
    bot = s2.crop((0, int(h * 0.72), w, h))
    bot_cells = extract_grid(bot, 1, 4, margin_ratio=0.05)
    bot_names = ["ornament-knot", "brand-symbol-alt", "ornament-star", "divider-pyramid"]
    for cell, name in zip(bot_cells, bot_names):
        if cell:
            folder = "brand" if name.startswith("brand") else "ornaments"
            save_png(cell, OUT / folder / f"{name}.png")

    # Small diamond for section dividers
    # Try crop center knot as diamond
    diamond_src = mid.crop((int(mw * 0.35), int(mh * 0.55), int(mw * 0.65), int(mh * 0.72)))
    diamond = crop_content(diamond_src, pad=2)
    save_png(diamond, OUT / "ornaments" / "divider-diamond.png")

    # --- Sheet 3: icons 5 cols x 5 rows ---
    s3 = load_keyed("13_08_56 (3)")
    icons = extract_grid(s3, 5, 5, margin_ratio=0.08)
    icon_names = [
        "compass", "projects-cube", "articles-quill", "initiatives-hands", "research-atom",
        "library", "contact", "menu", "close", "arrow-right",
        "chevron-right", "search", "plus", "home", "chip",
        "settings", "user", "download", "shield", "bell",
        "research", "quill-small", "projects-small", "institute", "book-small", "contact-small",
    ]
    # Last row has 6? Spec says 5x5 = 25. Looking at image: row5 has 6 icons - might be denser.
    # Our 5x5 should work for first 25.
    mapping = {
        0: "compass",
        1: "projects-cube",
        2: "articles-quill",
        3: "initiatives-hands",
        4: "research-atom",
        5: "library",
        6: "contact",
        7: "menu",
        8: "close",
        9: "arrow-right",
        10: "chevron-right",
        11: "search",
        12: "plus",
        13: "home",
        14: "chip",
        15: "settings",
        16: "user",
        17: "download",
        18: "shield",
        19: "bell",
        20: "research",  # small search-like / research
        21: "quill-nav",
        22: "projects-nav",
        23: "institute",
        24: "book-nav",
    }
    # Actually row 5 from visual: search, quill, projects, building, book, mail
    for i, cell in enumerate(icons):
        name = mapping.get(i)
        if cell and name:
            save_png(cell, OUT / "icons" / f"{name}.png")

    # Extra: book-grid might be library icon
    # contact for quick nav from index 6

    # --- Photos: remove magenta border, keep art ---
    def process_photo(substr: str, out_name: str, target: tuple[int, int] | None = None) -> Image.Image:
        im = load_keyed(substr)
        # Crop non-magenta content
        cropped = crop_content(im, pad=0)
        # Slightly inset to remove thin magenta fringe
        inset = 2
        if cropped.width > 40 and cropped.height > 40:
            cropped = cropped.crop((inset, inset, cropped.width - inset, cropped.height - inset))
        # Convert remaining near-magenta fringe
        if target:
            cropped = cropped.resize(target, Image.Resampling.LANCZOS)
        # For opaque export: composite on dark if needed - keep RGBA for soft edges
        # But photos are mostly opaque - convert fully opaque RGB for webp size
        bg = Image.new("RGB", cropped.size, (8, 8, 7))
        if cropped.mode == "RGBA":
            bg.paste(cropped, mask=cropped.split()[-1])
            rgb = bg
        else:
            rgb = cropped.convert("RGB")
        save_webp(rgb, OUT / "images" / f"{out_name}.webp", quality=90)
        save_png(cropped if cropped.mode == "RGBA" else rgb.convert("RGBA"), OUT / "images" / f"{out_name}.png")
        return rgb

    hero = process_photo("13_08_57 (5)", "hero-horizon", (1920, 1080))
    # Mobile crop: center vertical-ish from hero
    hm = load_keyed("13_08_57 (5)")
    hm = crop_content(hm, pad=0)
    # Center crop to ~9:16-ish then resize
    hw, hh = hm.size
    target_ratio = 720 / 1100
    cur_ratio = hw / hh
    if cur_ratio > target_ratio:
        new_w = int(hh * target_ratio)
        x0 = (hw - new_w) // 2
        hm = hm.crop((x0, 0, x0 + new_w, hh))
    else:
        new_h = int(hw / target_ratio)
        y0 = (hh - new_h) // 3  # bias up a bit
        hm = hm.crop((0, y0, hw, y0 + new_h))
    hm_rgb = Image.new("RGB", hm.size, (8, 8, 7))
    if hm.mode == "RGBA":
        hm_rgb.paste(hm, mask=hm.split()[-1])
    else:
        hm_rgb = hm.convert("RGB")
    hm_rgb = hm_rgb.resize((720, 1100), Image.Resampling.LANCZOS)
    save_webp(hm_rgb, OUT / "images" / "hero-horizon-mobile.webp", quality=88)

    process_photo("13_08_59 (6)", "card-ai-lab", (900, 675))
    process_photo("13_08_59 (7)", "card-scale-architecture", (900, 675))
    process_photo("13_09_01 (8)", "card-notebooks-articles", (900, 675))
    process_photo("13_09_01 (9)", "card-institute-world", (900, 675))

    # Mobile thumbs
    for src, name in [
        ("card-ai-lab", "card-ai-lab-mobile"),
        ("card-scale-architecture", "card-scale-architecture-mobile"),
        ("card-notebooks-articles", "card-notebooks-articles-mobile"),
        ("card-institute-world", "card-institute-world-mobile"),
    ]:
        p = OUT / "images" / f"{src}.webp"
        im = Image.open(p).convert("RGB")
        # center crop 76x70 ratio then resize
        tw, th = 152, 140
        w, h = im.size
        r = tw / th
        if w / h > r:
            nw = int(h * r)
            x0 = (w - nw) // 2
            im = im.crop((x0, 0, x0 + nw, h))
        else:
            nh = int(w / r)
            y0 = (h - nh) // 2
            im = im.crop((0, y0, w, y0 + nh))
        im = im.resize((tw, th), Image.Resampling.LANCZOS)
        save_webp(im, OUT / "images" / f"{name}.webp", quality=85)

    # Noise/stars texture from top of hero
    hero_full = load_keyed("13_08_57 (5)")
    hero_c = crop_content(hero_full, pad=0)
    sky = hero_c.crop((0, 0, hero_c.width, int(hero_c.height * 0.35)))
    sky = sky.resize((1200, 600), Image.Resampling.LANCZOS)
    # Increase contrast of stars - keep as semi-transparent dark with dots
    save_png(sky.convert("RGBA"), OUT / "textures" / "noise-stars.png")

    # Copy brand-symbol as main (from first monogram)
    main_brand = OUT / "brand" / "brand-symbol-main.png"
    if main_brand.exists():
        Image.open(main_brand).save(OUT / "brand" / "brand-symbol.png")
        print("  brand-symbol.png ready")
    orbit = OUT / "brand" / "brand-symbol-orbit.png"
    if orbit.exists():
        print("  brand-symbol-orbit.png ready")

    print("=== Done ===")
    # List all
    for p in sorted(OUT.rglob("*")):
        if p.is_file():
            print(p.relative_to(ROOT), p.stat().st_size)


if __name__ == "__main__":
    main()
