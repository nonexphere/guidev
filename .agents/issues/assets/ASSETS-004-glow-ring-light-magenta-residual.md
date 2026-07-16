---
id: ASSETS-004
title: glow-ring-light.png inutilizável por residual magenta (~18%)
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
  - "public/assets/brand/glow-ring-light.png — residual_magenta ~18.46%; visual quase só pink sobre preto"
  - "Análise automatizada de chroma residual em public/assets"
impact: >
  Se usado no tema light, introduz manchas magenta e quebra a paleta cream/gold.
proposed_action: >
  Re-chroma com threshold mais apertado ou regenerar glow ring em dourado transparente; descartar versão atual.
validation_notes: >
  pct magenta residual <0.2% em amostra; visual gold/amber sem pink.
---

## Contexto

Descoberto na auditoria visual de mockups (`ref/`), sheets raw (`ref/data*`) e assets processados (`public/assets/`), além de screenshots em `.compare/`.

## Links

- Auditoria: sessão de análise de imagens (mockups + public/assets + .compare)
- Specs relacionadas: `ref/*.json`, `ref/light/*.json`, `ref/motion/*.json`
- Inventário: `ref/PENDING_ASSETS.md`, `ref/MISSING_ASSETS.md`

