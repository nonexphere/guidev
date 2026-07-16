---
id: ASSETS-008
title: Ornamentos e texturas light com halo magenta residual
category: assets
type: bug
status: OPEN
severity: MEDIUM
owner: guidev-assets
evidence_quality: confirmed
discovered_by: analysis
discovered_during: visual-audit-ref-public-assets-2026-07-16
discovered_at: 2026-07-16
evidence:
  - "public/assets/ornaments/sacred-geo-6-light.png ~4% magenta residual"
  - "public/assets/ornaments/sacred-geo-8-light.png ~0.75%"
  - "public/assets/ornaments/divider-center-knot-light.png ~1.09%"
  - "public/assets/library/library-cube-geometry-light.png ~1.4%"
  - "public/assets/library/library-book-open-light.webp ~0.71%"
  - "public/assets/images/hero-horizon-light-mobile.webp ~1.3%"
  - "public/assets/icons/icon-sun.png ~1.75%"
impact: >
  Franjas pink sutis em assets light degradam percepção premium do tema.
proposed_action: >
  Batch re-chroma / desfranja em todos os *-light de ornaments/library/icons listados; validar amostra automática <0.3%.
validation_notes: >
  Script de residual magenta <0.3% nos paths listados; inspeção visual spot-check.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`

