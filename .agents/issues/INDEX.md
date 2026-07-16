# Issues — guidev (auditoria visual 2026-07-16)

Issues criadas a partir da análise de mockups (`ref/`), assets processados (`public/assets/`) e `.compare/`.

**Total:** 29 issues · **Status:** OPEN

## Inventário

| ID | Sev | Tipo | Título | Path |
|----|-----|------|--------|------|
| `ASSETS-001` | HIGH | bug | project-card-servers-light.webp é crop multi-panel inválido | `assets/ASSETS-001-project-card-servers-light-multipanel-crop.md` |
| `ASSETS-002` | HIGH | bug | project-featured-scale-light.webp empilha dois frames com barra preta | `assets/ASSETS-002-project-featured-scale-light-multipanel-crop.md` |
| `ASSETS-003` | HIGH | bug | project-card-cloud-servers-light.webp crop multi-panel e resolução insuficiente | `assets/ASSETS-003-project-card-cloud-servers-light-bad-crop.md` |
| `ASSETS-004` | HIGH | bug | glow-ring-light.png inutilizável por residual magenta (~18%) | `assets/ASSETS-004-glow-ring-light-magenta-residual.md` |
| `ASSETS-005` | HIGH | bug | figure-silhouette-light.png com mancha magenta residual (~8%) | `assets/ASSETS-005-figure-silhouette-light-magenta.md` |
| `ASSETS-006` | MEDIUM | bug | particles-gold-light.png exportado em rosa em vez de ouro | `assets/ASSETS-006-particles-gold-light-pink-not-gold.md` |
| `ASSETS-007` | MEDIUM | bug | divider-ornament-light.png com traço rosa e canvas preto incorreto | `assets/ASSETS-007-divider-ornament-light-wrong-color.md` |
| `ASSETS-008` | MEDIUM | bug | Ornamentos e texturas light com halo magenta residual | `assets/ASSETS-008-ornaments-textures-residual-magenta.md` |
| `ASSETS-009` | HIGH | bug | hero-horizon-light.webp com resolução e compressão muito inferiores ao dark | `assets/ASSETS-009-hero-horizon-light-low-resolution.md` |
| `ASSETS-010` | HIGH | contract-drift | Hero light inclui ornaments e emblem baked-in (conflita com composição do app) | `assets/ASSETS-010-hero-horizon-light-baked-ornaments.md` |
| `ASSETS-011` | HIGH | gap | Cards e capas light com resolução muito abaixo dos pares dark | `assets/ASSETS-011-light-cards-resolution-gap-vs-dark.md` |
| `ASSETS-012` | HIGH | gap | Falta project-hero-ai-brain-light.webp | `assets/ASSETS-012-missing-project-hero-ai-brain-light.md` |
| `ASSETS-013` | HIGH | gap | Falta project-featured-ai-lab-light.webp | `assets/ASSETS-013-missing-project-featured-ai-lab-light.md` |
| `ASSETS-014` | MEDIUM | gap | Pasta public/og/ inexistente — OG images das specs light/dark ausentes | `assets/ASSETS-014-missing-open-graph-images.md` |
| `ASSETS-015` | MEDIUM | bug | Thumbs de artigos com ~1KB / qualidade inútil | `assets/ASSETS-015-article-thumbs-near-empty.md` |
| `ASSETS-016` | MEDIUM | bug | Recortes social *-sm desalinhados — usar versões grandes | `assets/ASSETS-016-social-sm-crops-misaligned.md` |
| `ASSETS-017` | LOW | gap | GitHub social existe só em light — dark ainda genérico | `assets/ASSETS-017-github-social-dark-missing.md` |
| `ASSETS-018` | MEDIUM | risk | hero-horizon.png pesado (2.4MB) duplica hero-horizon.webp | `assets/ASSETS-018-hero-horizon-png-webp-duplicate-heavy.md` |
| `ASSETS-019` | LOW | risk | ui-phone-mock-*-light.webp são scraps de board (3–5KB), não assets de produto | `assets/ASSETS-019-ui-phone-mocks-light-not-product-assets.md` |
| `ASSETS-020` | LOW | risk | icon-send-light.png crop mínimo (64x60, só contorno) | `assets/ASSETS-020-icon-send-light-fragile-crop.md` |
| `DESIGN-001` | HIGH | contract-drift | Navegação inconsistente entre mockups dark/light e specs | `design/DESIGN-001-nav-inconsistent-across-mockups.md` |
| `DESIGN-002` | MEDIUM | contract-drift | Naming Instituto vs Iniciativas / rotas duplicadas | `design/DESIGN-002-instituto-vs-iniciativas-naming.md` |
| `DESIGN-003` | LOW | contract-drift | Copyright © 2025 nos mockups vs © 2026 no build | `design/DESIGN-003-copyright-year-mock-vs-build.md` |
| `DESIGN-004` | MEDIUM | contract-drift | Card Instituto processado diverge do mock (pomba+louros vs mãos+Terra simples) | `design/DESIGN-004-institute-card-asset-vs-mock-concept.md` |
| `DESIGN-005` | MEDIUM | gap | Biblioteca aparece em mockups de header mas não na nav canônica do código | `design/DESIGN-005-biblioteca-header-presence-undecided.md` |
| `IMPLEMENTATION-001` | HIGH | contract-drift | Home implementada diverge do mock no hero (paisagem fraca/ausente) | `implementation/IMPLEMENTATION-001-home-build-hero-diverges-from-mock.md` |
| `IMPLEMENTATION-002` | HIGH | risk | Tema light ainda depende de fallbacks dark quando pares fracos/ausentes | `implementation/IMPLEMENTATION-002-light-theme-fallback-to-dark-photos.md` |
| `DOCS-001` | MEDIUM | gap | PENDING_ASSETS.md parcialmente desatualizado após data3/data4 | `docs/DOCS-001-pending-assets-md-stale.md` |
| `DOCS-002` | MEDIUM | contract-drift | Specs JSON por tela herdam nav divergente dos mockups | `docs/DOCS-002-json-specs-inherit-nav-inconsistency.md` |

## Por severidade

### HIGH

- `ASSETS-001` — project-card-servers-light.webp é crop multi-panel inválido
- `ASSETS-002` — project-featured-scale-light.webp empilha dois frames com barra preta
- `ASSETS-003` — project-card-cloud-servers-light.webp crop multi-panel e resolução insuficiente
- `ASSETS-004` — glow-ring-light.png inutilizável por residual magenta (~18%)
- `ASSETS-005` — figure-silhouette-light.png com mancha magenta residual (~8%)
- `ASSETS-009` — hero-horizon-light.webp com resolução e compressão muito inferiores ao dark
- `ASSETS-010` — Hero light inclui ornaments e emblem baked-in (conflita com composição do app)
- `ASSETS-011` — Cards e capas light com resolução muito abaixo dos pares dark
- `ASSETS-012` — Falta project-hero-ai-brain-light.webp
- `ASSETS-013` — Falta project-featured-ai-lab-light.webp
- `DESIGN-001` — Navegação inconsistente entre mockups dark/light e specs
- `IMPLEMENTATION-001` — Home implementada diverge do mock no hero (paisagem fraca/ausente)
- `IMPLEMENTATION-002` — Tema light ainda depende de fallbacks dark quando pares fracos/ausentes

### MEDIUM

- `ASSETS-006` — particles-gold-light.png exportado em rosa em vez de ouro
- `ASSETS-007` — divider-ornament-light.png com traço rosa e canvas preto incorreto
- `ASSETS-008` — Ornamentos e texturas light com halo magenta residual
- `ASSETS-014` — Pasta public/og/ inexistente — OG images das specs light/dark ausentes
- `ASSETS-015` — Thumbs de artigos com ~1KB / qualidade inútil
- `ASSETS-016` — Recortes social *-sm desalinhados — usar versões grandes
- `ASSETS-018` — hero-horizon.png pesado (2.4MB) duplica hero-horizon.webp
- `DESIGN-002` — Naming Instituto vs Iniciativas / rotas duplicadas
- `DESIGN-004` — Card Instituto processado diverge do mock (pomba+louros vs mãos+Terra simples)
- `DESIGN-005` — Biblioteca aparece em mockups de header mas não na nav canônica do código
- `DOCS-001` — PENDING_ASSETS.md parcialmente desatualizado após data3/data4
- `DOCS-002` — Specs JSON por tela herdam nav divergente dos mockups

### LOW

- `ASSETS-017` — GitHub social existe só em light — dark ainda genérico
- `ASSETS-019` — ui-phone-mock-*-light.webp são scraps de board (3–5KB), não assets de produto
- `ASSETS-020` — icon-send-light.png crop mínimo (64x60, só contorno)
- `DESIGN-003` — Copyright © 2025 nos mockups vs © 2026 no build

## Categorias

- `assets/` — qualidade, crop, chroma, missing files
- `design/` — IA, nav, naming, conceito visual
- `implementation/` — gap mock vs build
- `docs/` — inventários e specs desatualizados

Gerado em 2026-07-16 por análise visual (não por issue-lifecycle `.llms` — path pedido: `.agents/issues`).
