---
id: ASSETS-006
title: particles-gold-light.png exportado em rosa em vez de ouro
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
  - "public/assets/textures/particles-gold-light.png — partículas pink/magenta em canvas preto"
  - "Nome implica gold; cor real é residual de chroma"
impact: >
  Textura de partículas light quebra branding dourado e parece erro de key.
proposed_action: >
  Regenerar partículas em ouro/âmbar (#B18A52 family) com alpha limpo; ou recolor + limpar.
validation_notes: >
  Partículas legíveis como gold em fundo escuro/claro; sem pink dominante.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`

