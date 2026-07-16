# Pending assets — Light theme & Motion

Inventory of media still missing for full light-theme and motion fidelity.
CSS tokens, theme toggle, and motion system ship **without** these files (dark fallbacks).
Stop condition for implementation: remaining gaps are asset-only.

**Sources:** `ref/light/design-system.json`, `ref/light/*.json` (`assets.required_theme_variants`, `extra`), `ref/motion/system.json`  
**Generated:** 2026-07-16  
**Status legend:** `missing` | `fallback_dark` | `optional` | `ok_shared_gold`

---

## Summary

| Class | Count (approx) | Blocks |
|-------|----------------|--------|
| Shared light photo/texture variants | 6+ | Light fidelity (hero, grain, ecosystem cards) |
| Per-page OG social images | 9 | Polish / SEO only |
| Motion boards (reference only) | n/a | Specs are JSON; no runtime assets required |
| Gold stroke icons / ornaments | many | **ok_shared_gold** — usable on light |

---

## A. Shared photographic / texture variants (blocks light fidelity)

| ID | Proposed path | Dark source | Spec reference | Blocks | Status | Fallback |
|----|---------------|-------------|----------------|--------|--------|----------|
| LA-001 | `public/assets/images/hero-horizon-light.webp` | `public/assets/images/hero-horizon.webp` | All `ref/light/*.json` → `assets.required_theme_variants` | light fidelity | **missing** | Use dark horizon under cream overlay (`--hero-overlay`) |
| LA-002 | `public/assets/textures/noise-grain-light.png` | `public/assets/textures/noise-stars.png` | Same `required_theme_variants` | light fidelity | **missing** | Dark stars at low opacity + `mix-blend-mode: multiply` |
| LA-003 | `public/assets/images/card-ai-lab-light.webp` | `public/assets/images/card-ai-lab.webp` | `ref/light/home.json` → `assets.extra` | light fidelity | **missing** | Dark card image |
| LA-004 | `public/assets/images/card-institute-world-light.webp` | `public/assets/images/card-institute-world.webp` | `ref/light/home.json` → `assets.extra` | light fidelity | **missing** | Dark card image |
| LA-005 | `public/assets/images/card-notebooks-articles-light.webp` | `public/assets/images/card-notebooks-articles.webp` | `ref/light/home.json` → `assets.extra` | light fidelity | **missing** | Dark card image |
| LA-006 | `public/assets/images/card-scale-architecture-light.webp` | `public/assets/images/card-scale-architecture.webp` | `ref/light/home.json` → `assets.extra` | light fidelity | **missing** | Dark card image |

### Related dark project / article covers (no light pair named, polish)

| ID | Dark path | Notes | Status |
|----|-----------|-------|--------|
| LA-010 | `public/assets/projects/*.webp` | Project cards remain dark-atmosphere photos on cream UI | fallback_dark |
| LA-011 | `public/assets/articles/covers/*.webp` | Article covers un-paired for light | fallback_dark |
| LA-012 | `public/assets/initiatives/*.webp` | Institute imagery un-paired | fallback_dark |
| LA-013 | `public/assets/library/*.webp` | Library featured cube etc. | fallback_dark |

---

## B. Open Graph / social light images (polish)

| ID | Path | Spec | Status |
|----|------|------|--------|
| OG-001 | `/og/home-light.jpg` | ref/light/home.json | missing |
| OG-002 | `/og/manifesto-light.jpg` | ref/light/manifesto.json | missing |
| OG-003 | `/og/artigos-light.jpg` | ref/light/artigos.json | missing |
| OG-004 | `/og/artigo-light.jpg` | ref/light/artigo.json | missing |
| OG-005 | `/og/projetos-light.jpg` | ref/light/projetos.json | missing |
| OG-006 | `/og/projeto-light.jpg` | ref/light/projeto.json | missing |
| OG-007 | `/og/biblioteca-light.jpg` | ref/light/biblioteca.json | missing |
| OG-008 | `/og/contato-light.jpg` | ref/light/contato.json | missing |
| OG-009 | `/og/iniciativas-light.jpg` | ref/light/iniciativas.json | missing |

---

## C. Shared gold-line assets (OK on light — do not block)

Spec field `shared_svgs_ok_on_light` across pages:

- Brand monogram / orbit PNGs (`public/assets/brand/*`)
- Ornaments: corners, dividers (`public/assets/ornaments/*`)
- Thin gold icons (`public/assets/icons/*`, `glyph-*`)
- Social icons (circular dark discs may need light-disc variants later — **optional polish**)

| ID | Note | Status |
|----|------|--------|
| SH-001 | Social circle icons have dark fills — readable but heavy on cream | optional |
| SH-002 | Menu/close icons (dark sheet crops) | optional recolor |

---

## D. Motion system — no missing runtime assets

| Spec | Runtime need | Status |
|------|--------------|--------|
| `ref/motion/system.json` tokens | CSS variables in `tokens.css` / `motion.css` | implemented without asset |
| Theme circular reveal | CSS clip-path / View Transitions | implemented without asset |
| Page transition fade+scale | `.page-enter` | implemented without asset |
| Scroll reveal + stagger | `.reveal` + `Reveal` component | implemented without asset |
| Nav spring underline | `.nav-underline` in Header | implemented without asset |
| Toggle rotate moon/sun | SVG in `ThemeToggle` | implemented without asset |
| Board PNGs under `ref/motion/*.png` | Design reference only | not shipped |

---

## E. Implemented without asset (CSS/token work)

- `[data-theme="light"]` token map (cream page, dark text, gold `#A67C42`)
- `localStorage` key `theme` = `dark` \| `light` \| `system`
- Theme toggle control in header + mobile menu
- Reduced-motion: short fades; no circular expand / parallax loops
- Page enter animation on public layout
- Hover lifts on buttons (token distances)
- Hero / page heroes use `--hero-overlay`, `--texture-noise`, `--mix-blend-texture`

---

## F. Generation brief (for asset pipeline)

When generating light packs:

1. **Hero horizon light:** same composition as dark, higher key, soft golden sun/haze, cream-compatible edges for `#F6F1E8` wash.
2. **Noise grain light:** fine warm grain, transparent PNG, no starfield.
3. **Ecosystem cards light:** same subjects (AI brain, institute hands/world, notebooks, architecture) with airy backgrounds and soft amber highlights — not inverted dark frames.
4. Export WebP; keep dark filenames as pair with `-light` suffix.

---

## G. Stop condition

Implementation of light UI + motion **stops for media** once LA-001…LA-006 and optional social disc recolors remain. Everything else is code/token work already in scope.

---

## H. Expanded inventory notes (explore pass)

A full path-by-path expansion (article cover pairs, project cards, initiative hero, library featured, optional parallax layers, OG set, gold-icon recolor groups) is maintained conceptually as **56 candidate entries**; the **blocking minimum** for visual light fidelity remains LA-001…LA-006 plus optional social disc recolors. All other photographic pairs are **fallback_dark** until generated.

Motion boards under `ref/motion/*.png` are design references only — no runtime files required.

---

## H. Code gaps status (2026-07-16 continue)

| ID | Status | Notes |
|----|--------|-------|
| CG-001/002 | **wired** | `--hero-image` / `--hero-image-mobile` tokens; light theme prefers `*-light.webp` with dark URL fallback layer |
| CG-003 | **wired** | `imageLight` / `imageLightMobile` on ecosystem cards + `ThemeImage` onError → dark |
| CG-004 | open | `og:image` / `/og/` still not wired (SEO polish) |
| B1 | **fixed** | Admin preview uses `var(--bg-page)` |
| B2–B3 | **fixed** | MarkdownView code/pre use `var(--surface-code)` |

When LA-001…LA-006 files are dropped into `public/assets/`, light theme picks them up automatically without further code changes for hero/cards.
