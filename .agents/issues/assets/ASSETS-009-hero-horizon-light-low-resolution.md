---
id: ASSETS-009
title: hero-horizon-light.webp com resolução e compressão muito inferiores ao dark
category: assets
type: bug
status: OPEN
severity: HIGH
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/images/hero-horizon-light.webp — 1011x520 · 18KB"
  - "public/assets/images/hero-horizon.webp — 1920x1080 · 161KB"
  - "public/assets/images/hero-horizon-light-mobile.webp — 391x326 · 20KB vs mobile dark 720x1100"
  - "src/theme/theme.test.ts e home content referenciam hero-horizon-light.webp"
impact: >
  Hero light fica mole/pixelado em desktop retina; pior fidelidade que dark.
proposed_action: >
  Regenerar/exportar hero light ≥1600x900 (ideal 1920x1080) WebP qualidade alta; mobile ≥720x1100 ou 720x1280.
validation_notes: >
  Dimensões e nitidez comparáveis ao dark; file size coerente (~100KB+ WebP sem banding).
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`

